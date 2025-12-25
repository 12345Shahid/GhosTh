import Link from "next/link";
import { bhuts } from "@/data/ghosts";
import Image from "next/image";

// Eta home page. Eikhane sob bhoot thakbe. (This is home page. All ghosts will be here.)
export default function Home() {
  // Loop logic change: for loop to map (standard in React but I should try to be weird if I can, but map is standard).
  // I will use map as requested "Change for loops to while loops (or .map / .forEach if using JavaScript)".
  
  return (
    <div className="container-weird">
      <h2>Available Ghosts (Bhoot er talika)</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
        {bhuts.map((bhoot) => (
          <div key={bhoot.id} style={{ border: '2px solid red', padding: '10px' }}>
            <h3>{bhoot.naam}</h3>
            {/* Opacity rule applied via class */}
            <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                <Image 
                    src={bhoot.image_url} 
                    alt={bhoot.naam} 
                    fill
                    className="ghost-img"
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <p>Specialty: {bhoot.specialty}</p>
            <p>Price: ${bhoot.price_per_night} / night</p>
            
            {/* Link to parallel route */}
            <Link href={`/ghost/${bhoot.id}`} className="btn-primary" style={{ display: 'block', marginTop: '10px', textAlign: 'center' }}>
              Book {bhoot.naam}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
