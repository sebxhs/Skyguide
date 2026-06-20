import { findStationByName } from "@/lib/stations";
import { findDestination, searchDestinations, getAllDestinations } from "@/lib/destinations";
import { navigate, getAllStationNames } from "@/lib/router";

export async function POST(request: Request) {
  const body = await request.json();
  const { action, from, to } = body as {
    action: string;
    from?: string;
    to?: string;
  };

  if (action === "stations") {
    return Response.json({ stations: getAllStationNames() });
  }

  if (action === "destinations") {
    const allDests = getAllDestinations();
    return Response.json({
      destinations: allDests.map((d) => ({
        id: d.id,
        name: d.name,
        category: d.category,
      })),
    });
  }

  if (action === "search") {
    if (!to) {
      return Response.json({ error: "Missing search query" }, { status: 400 });
    }
    const results = searchDestinations(to);
    return Response.json({
      results: results.map((d) => ({
        id: d.id,
        name: d.name,
        category: d.category,
      })),
    });
  }

  if (action === "navigate") {
    if (!from || !to) {
      return Response.json(
        { error: "Both 'from' (station) and 'to' (destination) are required" },
        { status: 400 }
      );
    }

    const fromStation = findStationByName(from);
    if (!fromStation) {
      return Response.json(
        {
          error: `Station "${from}" not found`,
          suggestion: "Try one of: " + getAllStationNames().join(", "),
        },
        { status: 404 }
      );
    }

    const destination = findDestination(to);
    if (!destination) {
      const allDests = getAllDestinations();
      return Response.json(
        {
          error: `Destination "${to}" not found`,
          suggestion:
            "Try one of: " + allDests.map((d) => d.name).join(", "),
        },
        { status: 404 }
      );
    }

    const result = navigate(fromStation.id, destination.id);
    if (!result) {
      return Response.json(
        { error: "Could not find a route" },
        { status: 404 }
      );
    }

    return Response.json({ route: result });
  }

  return Response.json({ error: "Unknown action" }, { status: 400 });
}
