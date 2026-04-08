import ytDlp from "@/lib/yt-dlp";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const info =  await ytDlp.getInfoAsync("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
        return NextResponse.json(info);
    } catch (error) {
     return NextResponse.json({ error: "An error occurred while fetching the information." }, { status: 500 });
    }
}