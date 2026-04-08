import ytDlp from "@/lib/yt-dlp";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const videoUrl = searchParams.get("url");

    if (!videoUrl) {
        return NextResponse.json({ error: "Video URL is required." }, { status: 400 });
    }

    try {
        const info =  await ytDlp.getInfoAsync(videoUrl);
        return NextResponse.json(info);
    } catch (error) {
     return NextResponse.json({ error: "An error occurred while fetching the information." }, { status: 500 });
    }
}