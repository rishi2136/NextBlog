import { NextResponse, NextRequest } from "next/server";
import connectDB from "@/lib/mongodb";
import Event from "@/app/database/event.model"
import {v2 as cloudinary} from "cloudinary"

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const formData = await req.formData();

        let event;
        try {
            event = Object.fromEntries(formData.entries());
        } catch (e) {
            return NextResponse.json({ message: "Invalid JSON data format" }, { status: 400 });
        }

        const file = formData.get('image') as File;

        if (!file) return NextResponse.json({ message: 'Image file is required' }, { status: 400 })
        
        const tags = JSON.parse(formData.get('tags') as string);
        const agenda = JSON.parse(formData.get('agenda') as string);
        
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({ resource_type: 'image', folder: 'NextBlog' }, (error, results) => {
                if (error) return reject(error);

                resolve(results);
            }).end(buffer)
        });

        event.image = (uploadResult as {secure_url: string}).secure_url

        const createdEvent = await Event.create({
            ...event,
                tags: tags,
                agenda: agenda
            
        });

        return NextResponse.json({ message: 'Event created successfully', event: createdEvent }, { status: 201 });
    } catch (e) { 
        console.error(e);
        return NextResponse.json({ message: "Event Creation Failed", error: e instanceof Error ? e.message : 'Unknown' }, {status: 500});
    }
}


export async function GET(req: NextRequest) {
    try {
        await connectDB();

        const events = await Event.find().sort({ createdAt: -1 });

        return NextResponse.json({message: 'Event fecthed successfully', events}, {status: 200})
        
    } catch (e) {
        return NextResponse.json({message: 'Event fetching failed', error: e}, {status: 500})
    }
}


// {
//   "title": "Cloud Next 2026",
//   "description": "Google’s premier cloud computing event, showcasing innovations in AI, infrastructure, and enterprise solutions.",
//   "overview": "Cloud Next 2025 highlights the latest in cloud-native development, Kubernetes, AI, and enterprise scalability. Developers, architects, and executives gather to learn about new Google Cloud services, best practices, and success stories.",
//   "image": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2340",
//   "venue": "Moscone Center",
//   "location": "San Francisco, CA",
//   "date": "2025-04-10",
//   "time": "08:30",
//   "mode": "Hybrid (In-Person & Online)",
//   "audience": "Cloud engineers, DevOps, enterprise leaders, AI researchers",
//   "agenda": [
//     "08:30 AM - 09:30 AM | Keynote: AI-Driven Cloud Infrastructure",
//     "09:45 AM - 11:00 AM | Deep Dives: Kubernetes, Data Analytics, Security",
//     "11:15 AM - 12:30 PM | Product Demos & Networking",
//     "12:30 PM - 01:30 PM | Lunch",
//     "01:30 PM - 03:00 PM | Workshops: Scaling with GCP",
//     "03:15 PM - 04:30 PM | Fireside Chat: The Future of Enterprise Cloud"
//   ],
//   "organizer": "Google Cloud organizes Cloud Next to connect global businesses, developers, and innovators with the latest technologies and best practices in cloud computing.",
//   "tags": ["Cloud", "DevOps", "Kubernetes", "AI"]
// }