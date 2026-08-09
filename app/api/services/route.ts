import { NextResponse } from "next/server";
import pool, { initializeDatabase } from "@/lib/db";

export async function GET() {
  try {
    await initializeDatabase();

    const result = await pool.query(`
      SELECT
        id,
        name,
        url,
        status,
        response_time AS "responseTime",
        uptime,
        created_at AS "createdAt"
      FROM services
      ORDER BY created_at DESC
    `);

    return NextResponse.json({
      success: true,
      services: result.rows,
    });
  } catch (error) {
    console.error("GET /api/services error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load services",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await initializeDatabase();

    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const url = String(body.url ?? "").trim();

    if (!name || !url) {
      return NextResponse.json(
        {
          success: false,
          error: "Name and URL are required",
        },
        { status: 400 },
      );
    }

    try {
      new URL(url);
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid URL",
        },
        { status: 400 },
      );
    }

    const result = await pool.query(`
      
        INSERT INTO services (name, url, status)
        VALUES ($1, $2, 'unknown')
        RETURNING
          id,
          name,
          url,
          status,
          response_time AS "responseTime",
          uptime,
          created_at AS "createdAt"
      `,
      [name, url],
    );

    return NextResponse.json(
      {
        success: true,
        service: result.rows[0],
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/services error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to create service",
      },
      { status: 500 },
    );
  }
}