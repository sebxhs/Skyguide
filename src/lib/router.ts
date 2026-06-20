import {
  stations,
  connections,
  getStation,
  type Station,
  type Line,
  type Connection,
  LINE_NAMES,
} from "./stations";
import { getWalkingDirections, type Destination } from "./destinations";

export interface RouteSegment {
  type: "walk" | "transit" | "transfer";
  line?: Line;
  direction?: string;
  fromStation?: string;
  toStation?: string;
  stops?: string[];
  minutes: number;
  description: string;
}

export interface NavigationResult {
  destination: Destination;
  nearestStation: Station;
  totalMinutes: number;
  segments: RouteSegment[];
  boardingTip: string;
  recommendedExit: { name: string; description: string };
  walkingDirections: string[];
  summary: string;
}

interface GraphNode {
  stationId: string;
  line: Line;
}

interface PathNode {
  node: GraphNode;
  parent: PathNode | null;
  cost: number;
  connection: Connection | null;
}

function getNeighbors(
  stationId: string,
  currentLine: Line | null
): { neighbor: GraphNode; cost: number; connection: Connection }[] {
  const results: { neighbor: GraphNode; cost: number; connection: Connection }[] = [];
  const station = getStation(stationId);
  if (!station) return results;

  for (const conn of connections) {
    if (conn.from === stationId && conn.to !== stationId) {
      results.push({
        neighbor: { stationId: conn.to, line: conn.line },
        cost: conn.travelMinutes,
        connection: conn,
      });
    }
    if (conn.to === stationId && conn.from !== stationId) {
      results.push({
        neighbor: { stationId: conn.from, line: conn.line },
        cost: conn.travelMinutes,
        connection: { ...conn, from: conn.to, to: conn.from },
      });
    }
  }

  if (station.lines.length > 1 && currentLine) {
    for (const line of station.lines) {
      if (line !== currentLine) {
        const transferTime = stationId === "waterfront" ? 5 : stationId === "commercial-broadway" ? 4 : 3;
        results.push({
          neighbor: { stationId, line },
          cost: transferTime,
          connection: { from: stationId, to: stationId, line, travelMinutes: transferTime },
        });
      }
    }
  }

  return results;
}

function findShortestPath(fromId: string, toId: string): PathNode | null {
  const fromStation = getStation(fromId);
  const toStation = getStation(toId);
  if (!fromStation || !toStation) return null;

  const startNodes: PathNode[] = fromStation.lines.map((line) => ({
    node: { stationId: fromId, line },
    parent: null,
    cost: 0,
    connection: null,
  }));

  const visited = new Set<string>();
  const queue: PathNode[] = [...startNodes];

  const nodeKey = (n: GraphNode) => `${n.stationId}:${n.line}`;

  for (const start of startNodes) {
    visited.add(nodeKey(start.node));
  }

  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost);
    const current = queue.shift()!;

    if (current.node.stationId === toId) {
      return current;
    }

    const neighbors = getNeighbors(current.node.stationId, current.node.line);
    for (const { neighbor, cost, connection } of neighbors) {
      const key = nodeKey(neighbor);
      if (!visited.has(key)) {
        visited.add(key);
        queue.push({
          node: neighbor,
          parent: current,
          cost: current.cost + cost,
          connection,
        });
      }
    }
  }

  return null;
}

function reconstructPath(endNode: PathNode): PathNode[] {
  const path: PathNode[] = [];
  let current: PathNode | null = endNode;
  while (current) {
    path.unshift(current);
    current = current.parent;
  }
  return path;
}

function getDirection(fromId: string, toId: string, line: Line): string {
  const fromStation = getStation(fromId);
  const toStation = getStation(toId);
  if (!fromStation || !toStation) return "";

  const lineStations = stations.filter((s) => s.lines.includes(line));
  const fromIdx = lineStations.findIndex((s) => s.id === fromId);
  const toIdx = lineStations.findIndex((s) => s.id === toId);

  if (fromIdx === -1 || toIdx === -1) return "";

  if (line === "expo") {
    return toIdx > fromIdx ? "towards King George" : "towards Waterfront";
  } else if (line === "millennium") {
    return toIdx > fromIdx ? "towards Lafarge Lake-Douglas" : "towards VCC-Clark";
  } else if (line === "canada") {
    if (toStation.id === "yvr-airport" || toStation.id === "sea-island-centre" || toStation.id === "templeton") {
      return "towards YVR-Airport";
    }
    if (toStation.id === "richmond-brighouse" || toStation.id === "lansdowne" || toStation.id === "aberdeen") {
      return "towards Richmond-Brighouse";
    }
    return toIdx > fromIdx ? "towards Richmond-Brighouse / YVR-Airport" : "towards Waterfront";
  }
  return "";
}

function buildSegments(path: PathNode[]): RouteSegment[] {
  const segments: RouteSegment[] = [];
  if (path.length < 2) return segments;

  let currentLine: Line | null = null;
  let segmentStart: string | null = null;
  let segmentStops: string[] = [];
  let segmentMinutes = 0;

  for (let i = 1; i < path.length; i++) {
    const node = path[i];
    const conn = node.connection;
    if (!conn) continue;

    const isTransfer = conn.from === conn.to;

    if (isTransfer) {
      if (segmentStart && currentLine) {
        const lastStop = segmentStops[segmentStops.length - 1] || segmentStart;
        const dir = getDirection(segmentStart, lastStop, currentLine);
        segments.push({
          type: "transit",
          line: currentLine,
          direction: dir,
          fromStation: getStation(segmentStart)?.name || segmentStart,
          toStation: getStation(lastStop)?.name || lastStop,
          stops: segmentStops.map((s) => getStation(s)?.name || s),
          minutes: segmentMinutes,
          description: `Take ${LINE_NAMES[currentLine]} ${dir}`,
        });
      }

      segments.push({
        type: "transfer",
        fromStation: getStation(conn.from)?.name || conn.from,
        minutes: conn.travelMinutes,
        description: `Transfer to ${LINE_NAMES[node.node.line]} at ${getStation(conn.from)?.name}`,
        line: node.node.line,
      });

      currentLine = node.node.line;
      segmentStart = null;
      segmentStops = [];
      segmentMinutes = 0;
      continue;
    }

    if (currentLine !== conn.line) {
      if (segmentStart && currentLine) {
        const lastStop = segmentStops[segmentStops.length - 1] || segmentStart;
        const dir = getDirection(segmentStart, lastStop, currentLine);
        segments.push({
          type: "transit",
          line: currentLine,
          direction: dir,
          fromStation: getStation(segmentStart)?.name || segmentStart,
          toStation: getStation(lastStop)?.name || lastStop,
          stops: segmentStops.map((s) => getStation(s)?.name || s),
          minutes: segmentMinutes,
          description: `Take ${LINE_NAMES[conn.line]} ${dir}`,
        });
      }
      currentLine = conn.line;
      segmentStart = conn.from;
      segmentStops = [conn.to];
      segmentMinutes = conn.travelMinutes;
    } else {
      if (!segmentStart) {
        segmentStart = conn.from;
      }
      segmentStops.push(conn.to);
      segmentMinutes += conn.travelMinutes;
    }
  }

  if (segmentStart && currentLine) {
    const lastStop = segmentStops[segmentStops.length - 1] || segmentStart;
    const dir = getDirection(segmentStart, lastStop, currentLine);
    segments.push({
      type: "transit",
      line: currentLine,
      direction: dir,
      fromStation: getStation(segmentStart)?.name || segmentStart,
      toStation: getStation(lastStop)?.name || lastStop,
      stops: segmentStops.map((s) => getStation(s)?.name || s),
      minutes: segmentMinutes,
      description: `Take ${LINE_NAMES[currentLine]} ${dir}`,
    });
  }

  return segments;
}

export function navigate(
  fromStationId: string,
  destinationId: string
): NavigationResult | null {
  const dest = getWalkingDirections(destinationId);
  if (!dest) return null;

  const toStation = getStation(dest.nearestStationId);
  if (!toStation) return null;

  const fromStation = getStation(fromStationId);
  if (!fromStation) return null;

  const sameStation = fromStationId === dest.nearestStationId;

  let transitSegments: RouteSegment[] = [];
  let transitMinutes = 0;

  if (!sameStation) {
    const pathEnd = findShortestPath(fromStationId, dest.nearestStationId);
    if (!pathEnd) return null;

    const path = reconstructPath(pathEnd);
    transitSegments = buildSegments(path);
    transitMinutes = pathEnd.cost;
  }

  const walkToStationMin = 3;
  const walkFromStationMin = dest.walkMinutes;
  const totalMinutes = walkToStationMin + transitMinutes + walkFromStationMin;

  const bestExit = dest.recommendedExit
    ? toStation.exits.find(
        (e) => e.name.toLowerCase().includes(dest.recommendedExit!.toLowerCase())
      ) || toStation.exits[0]
    : toStation.exits[0];

  const allSegments: RouteSegment[] = [
    {
      type: "walk",
      minutes: walkToStationMin,
      description: `Walk to ${fromStation.name} Station`,
    },
    ...transitSegments,
    {
      type: "walk",
      minutes: walkFromStationMin,
      description: `Walk from ${toStation.name} Station to ${dest.name}`,
    },
  ];

  const transitDesc = transitSegments
    .filter((s) => s.type === "transit")
    .map((s) => `${LINE_NAMES[s.line!]} ${s.direction}`)
    .join(", then ");

  const summary = sameStation
    ? `Walk from ${fromStation.name} Station to ${dest.name} (${totalMinutes} min total).`
    : `Take ${transitDesc} to ${toStation.name}, exit via ${bestExit.name}, then walk ${walkFromStationMin} min to ${dest.name} (${totalMinutes} min total).`;

  return {
    destination: dest,
    nearestStation: toStation,
    totalMinutes,
    segments: allSegments,
    boardingTip: fromStation.boardingTip,
    recommendedExit: { name: bestExit.name, description: bestExit.description },
    walkingDirections: dest.walkingSteps,
    summary,
  };
}

export function getAllStationNames(): string[] {
  return stations.map((s) => s.name);
}
