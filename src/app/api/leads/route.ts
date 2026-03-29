import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "user_leads.json");

// Ensure data directory exists
async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify([]));
  }
}

export async function GET() {
  try {
    await ensureDataFile();
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    return NextResponse.json({ error: "Failed to read lead data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDataFile();
    const newLead = await request.json();
    const data = await fs.readFile(DATA_FILE, "utf-8");
    const leads = JSON.parse(data);
    
    // Add timestamp and ID
    const leadWithMeta = {
      ...newLead,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    
    leads.push(leadWithMeta);
    await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2));
    
    return NextResponse.json({ success: true, lead: leadWithMeta });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save lead data" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await ensureDataFile();
    await fs.writeFile(DATA_FILE, JSON.stringify([]));
    return NextResponse.json({ success: true, message: "Lead cache purged successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to purge lead data" }, { status: 500 });
  }
}
