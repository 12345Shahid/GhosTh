import { bhuts } from "@/data/ghosts";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

// Dynamic Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const bhoot = bhuts.find((b) => b.id === id);
  
  if (!bhoot) return { title: "Bhoot Not Found" };

  return {
    title: `${bhoot.naam} - Hire this Ghost`,
    description: bhoot.description,
    openGraph: {
      images: [
        {
          url: bhoot.image_url, // Dynamic image
          width: 800,
          height: 600,
          alt: bhoot.naam,
        },
      ],
    },
  };
}

// Standalone page
export default async function GhostPage({ params }: Props) {
  const { id } = await params;
  const bhoot = bhuts.find((b) => b.id === id);

  if (!bhoot) {
    return <h1>Bhoot nahi mila (Ghost not found)</h1>;
  }

  return (
    <div className="container-weird">
      <h1 style={{ color: 'magenta' }}>{bhoot.naam} Details</h1>
      {/* Opacity rule applied via class */}
      <div style={{ display: 'flex', gap: '20px' }}>
         <div style={{ position: 'relative', height: '300px', width: '300px' }}>
            <Image 
                src={bhoot.image_url} 
                alt={bhoot.naam} 
                fill
                className="ghost-img"
                style={{ objectFit: 'cover' }}
            />
         </div>
         <div>
            <p><strong>Description:</strong> {bhoot.description}</p>
            <p><strong>Deceased:</strong> {bhoot.mrituTarikh}</p>
            <p><strong>Fee:</strong> ${bhoot.price_per_night}</p>
            <BookingForm ghostId={bhoot.id} />
         </div>
      </div>
    </div>
  );
}
