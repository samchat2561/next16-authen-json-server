import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="px-4 sm:px-10 py-6">
      <div className="max-w-7xl max-lg:max-w-3xl mx-auto">
        <div className="grid lg:grid-cols-2 items-center gap-x-12 gap-y-16">
          <div className="max-lg:text-center">
            <h1 className="md:text-5xl text-4xl leading-tight! font-bold text-slate-900 mb-6">สัมผัสอนาคตของการติดต่อสื่อสารด้วย AI</h1>
            <p className="text-base text-slate-600 leading-relaxed">
              ค้นพบวิธีการติดสื่อสารที่ชาญฉลาดกว่าเดิม ด้วยนวัตกรรมจากปัญญาประดิษฐ์ ตั้งแต่คำแนะนำเมนูที่ปรับแต่งให้เหมาะกับคุณ
              ไปจนถึงการจัดส่งที่รวดเร็วทันใจ เพลิดเพลินไปกับประสบการณ์การสื่อสารที่ออกแบบมาเพื่อคุณโดยเฉพาะ
            </p>

            <div className="mt-12 flex flex-wrap max-lg:justify-center gap-4">
              <Link href={"/"}
                className="px-6 py-3 text-base font-semibold text-white border border-violet-600 bg-violet-600 hover:bg-violet-700 rounded-full transition-all focus:outline-none">
                Explore Our Menu
              </Link>
              <Link href={"/contact"}
                className="px-6 py-3 text-base font-semibold text-violet-700 border border-violet-600 rounded-full hover:bg-gray-100 transition-all focus:outline-none">
                Contact Now
              </Link>
            </div>
          </div>
          {/* <div className="w-full aspect-12/9">
            <Image
              src="/assets/contact.jpg"
              width={400}
              height={300}
              loading="eager"
              className="w-auto h-full object-cover rounded-lg shadow-xl " alt="hero-img" />
          </div> */}

          <div className="bg-slate-50 rounded-lg border-2 border-gray-50 shadow-md overflow-hidden group">
            <div className="relative overflow-hidden">
              <Image
                src="/assets/contact.jpg"
                width={400}
                height={300}
                loading="eager"
                alt="hero-img"
                className="w-full h-80 object-cover group-hover:scale-125 transition-all duration-300"
              />
              <div className="px-4 py-2.5 text-white text-sm font-medium tracking-wider bg-violet-700 absolute bottom-0 right-0">16 เมษายน 2569</div>
            </div>
            <Link href={"/"} className="block p-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">อนาคตของการติดต่อและเทคโนโลยี</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed line-clamp-2">สำรวจว่าหุ่นยนต์และ AI กำลังปฏิวัติการติดต่ออย่างไร</p>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
