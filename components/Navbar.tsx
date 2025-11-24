import Image from "next/image"

export default function Navbar() {
    return (
        <>
        <nav className="w-full fixed z-50">
            <div className="w-full justify-between items-center px-12 py-2">
                <div id="logo" className="flex gap-3 items-center">
                    <Image
                        src="/images/logo.png"
                        alt="logo"
                        width={30}
                        height={60}
                    />
                    <h1 className="font-bold text-xl">Yhoiki <span className="bg-linear-60 from-green-400 to-green-600 text-transparent bg-clip-text">Topup</span></h1>
                </div>
            </div>
        </nav>
        </>
    )
}