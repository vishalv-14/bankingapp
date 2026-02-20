import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, mobile, service, details } = body;
    

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
});

   

    const [result] = await connection.execute(
      "INSERT INTO requests (name, email, mobile, service, details) VALUES (?, ?, ?, ?, ?)",
      [name, email, mobile, service, details]
    );

    console.log("DATA INSERTED SUCCESSFULLY");
    console.log("Insert Result:", result);

    await connection.end();

    return NextResponse.json({ message: "Saved successfully" });

  } catch (error: any) {
    console.error("FULL ERROR:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}