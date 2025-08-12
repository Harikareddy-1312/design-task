import Image from "next/image";

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-full">
        
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
           
           <a href="/websites/dripif" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/dripif.jpg" alt="dripif" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">dripify</h2>
            </div>
          </a>
          <a href="/websites/applestore" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/applestore.jpg" alt="Apple Store" width={400} height={250} className="w-full h-90 object-cover" />
             <div className="p-4">
              <h2 className="text-lg font-semibold">Apple Store</h2>
            </div>
          </a>

          <a href="/websites/cogniai" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/cogniai.jpg" alt="CogniAI" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">CogniAI</h2>
            </div>
          </a>

          <a href="/websites/architect" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/architect.jpg" alt="Architect" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Architect</h2>
            </div>
          </a>

          <a href="/websites/clickup" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/clickup.jpg" alt="Click Up" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Click Up</h2>
            </div>
          </a>

          <a href="/websites/freshfield" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/freshfield.jpg" alt="Freshfield" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Freshfield</h2>
            </div>
          </a>

          <a href="/websites/renewio" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/renewio.jpg" alt="Renewio" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Renewio</h2>
            </div>
          </a>

          <a href="/websites/health" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/health.jpg" alt="Health" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Health</h2>
            </div>
          </a>

          <a href="/websites/rebuild" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/rebuild.jpg" alt="Rebuild" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Rebuild</h2>
            </div>
          </a>

          <a href="/websites/ecofins" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/ecofins.jpg" alt="Ecofins" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Ecofins</h2>
            </div>
          </a>

          <a href="/websites/passionfroot" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/passionfroot.jpg" alt="PassionFroot" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">PassionFroot</h2>
            </div>
          </a>

          <a href="/websites/wavespace" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/wavespace.jpg" alt="WaveSpace" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">WaveSpace</h2>
            </div>
          </a>

          <a href="/websites/ebook" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/ebook.jpg" alt="eBook" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">eBook</h2>
            </div>
          </a>

          <a href="/websites/lyniq" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/lyniq.jpg" alt="Lyniq" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Lyniq</h2>
            </div>
          </a>

          <a href="/websites/unifi" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/unifi.jpg" alt="Unifi" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Unifi</h2>
            </div>
          </a>

          <a href="/websites/jeton" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/jeton.jpg" alt="Jeton" width={400} height={250} className="w-full h-90 object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Jeton</h2>
            </div>
          </a>

          <a href="/websites/vocalvideo" className="bg-white rounded-lg shadow hover:shadow-lg overflow-hidden transition-shadow">
            <Image src="/images/vocalvideo.jpg" alt="Vocal Video" width={400} height={250} className="w-full h-90object-cover" />
            <div className="p-4">
              <h2 className="text-lg font-semibold">Vocal Video</h2>
            </div>
          </a>

        </div>
      </main>
    </div>
  );
}
