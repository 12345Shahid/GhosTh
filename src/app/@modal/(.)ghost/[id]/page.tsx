import { bhuts } from "@/data/ghosts";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";

// Parallel Route (Modal)
// This intercepts /ghost/[id]
export default async function ModalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const bhoot = bhuts.find((b) => b.id === id);

  if (!bhoot) return null;

  return (
    <div 
        style={{
            position: 'fixed',
            top: 0, 
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backdropFilter: 'blur(5px)' // "weird" blur
        }}
    >
        <div style={{ 
            background: '#222', 
            padding: '20px', 
            border: '2px solid neon',
            maxWidth: '500px',
            width: '100%'
        }}>
            <h2>Interception! (Modal) - {bhoot.naam}</h2>
            <div style={{ position: 'relative', height: '200px', width: '100%', marginBottom: '10px' }}>
                <Image 
                    src={bhoot.image_url} 
                    alt={bhoot.naam} 
                    fill
                    className="ghost-img"
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <p>{bhoot.description}</p>
             <BookingForm ghostId={bhoot.id} />
             
             {/* Simple back button using history or link? 
                 In parallel routes, clicking outside or a link usually handles it.
                 I'll add a simple link to home to "close" it effectively or just rely on browser back.
             */}
             <a href="/" style={{ display: 'block', marginTop: '10px', color: 'red' }}>Close (Bhaago)</a>
        </div>
    </div>
  );
}
