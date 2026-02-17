export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#efefef] px-4 py-8 sm:px-8 md:px-12 lg:px-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:gap-12">
        <div className="grid grid-rows-[auto_auto_1fr_auto] gap-5 rounded-4xl bg-black p-6 shadow-2xl sm:p-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 row-span-2 rounded-2xl bg-linear-to-r from-purple-600 via-pink-500 to-orange-400 p-4 h-32 sm:h-36">
              <div className="flex flex-row flex-wrap items-start justify-between sm:flex-nowrap">
                <div className="order-1 flex h-12 w-12 items-center justify-center rounded-full bg-white sm:h-14 sm:w-14">
                  <span className="material-icons text-xl sm:text-2xl">person</span>
                </div>
                <div className="order-2 flex flex-row-reverse items-center gap-2 rounded-full bg-white/25 px-3 py-1 text-white sm:px-4 sm:py-2">
                  <span className="material-icons text-sm sm:text-base">palette</span>
                  <span className="text-xs sm:text-sm">Things</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 items-center gap-2">
            <div className="col-start-1 col-end-2">
              <h2 className="text-xl text-white sm:text-2xl">Liam O&apos;Connor</h2>
              <p className="mt-1 text-sm text-gray-400 sm:text-base">Visual Artist</p>
            </div>
            <button className="col-start-2 col-end-3 justify-self-end self-center text-xl text-pink-300">
              <span className="material-icons">push_pin</span>
            </button>
          </div>

          <div className="grid grid-flow-col grid-rows-2 gap-x-6 gap-y-1 place-content-start justify-evenly">
            <div className="col-span-1 row-span-2 flex basis-1/3 flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="material-icons text-yellow-400">star</span>
                <span className="text-white">5.0</span>
              </div>
              <span className="text-xs text-gray-400 sm:text-sm">Rating</span>
            </div>
            <div className="col-span-1 row-span-2 flex basis-1/3 flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="material-icons text-pink-300">work</span>
                <span className="text-white">$99</span>
              </div>
              <span className="text-xs text-gray-400 sm:text-sm">hours</span>
            </div>
            <div className="col-span-1 row-span-2 flex basis-1/3 flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="material-icons text-purple-300">schedule</span>
                <span className="text-white">12</span>
              </div>
              <span className="text-xs text-gray-400 sm:text-sm">Month</span>
            </div>
          </div>

          <div className="grid">
            <button className="col-span-1 place-self-stretch rounded-full bg-blue-500 py-3 text-sm text-white sm:py-4 sm:text-base">
              Get In Touch
            </button>
          </div>
        </div>

        <div className="grid grid-rows-[auto_auto_1fr_auto] gap-5 rounded-4xl bg-white p-6 shadow-xl sm:p-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 row-span-2 rounded-2xl bg-linear-to-br from-orange-500 via-red-500 to-pink-400 p-4 h-32 sm:h-36">
              <div className="flex flex-row flex-wrap items-start justify-between sm:flex-nowrap">
                <div className="order-1 flex h-12 w-12 items-center justify-center rounded-full bg-white sm:h-14 sm:w-14">
                  <span className="material-icons text-xl sm:text-2xl">person</span>
                </div>
                <div className="order-2 flex flex-row-reverse items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-gray-700 sm:px-4 sm:py-2">
                  <span className="material-icons text-sm sm:text-base">edit</span>
                  <span className="text-xs sm:text-sm">Sketch</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 items-center gap-2">
            <div className="col-start-1 col-end-2">
              <h2 className="text-xl text-gray-900 sm:text-2xl">Alex Turner</h2>
              <p className="mt-1 text-sm text-gray-400 sm:text-base">Creative Director</p>
            </div>
            <button className="col-start-2 col-end-3 justify-self-end self-center text-xl text-pink-400">
              <span className="material-icons">push_pin</span>
            </button>
          </div>

          <div className="grid grid-flow-col grid-rows-2 gap-x-6 gap-y-1 place-content-start justify-evenly">
            <div className="col-span-1 row-span-2 flex basis-1/3 flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="material-icons text-yellow-500">star</span>
                <span className="text-gray-900">5.0</span>
              </div>
              <span className="text-xs text-gray-400 sm:text-sm">Rating</span>
            </div>
            <div className="col-span-1 row-span-2 flex basis-1/3 flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="material-icons text-pink-500">work</span>
                <span className="text-gray-900">$150</span>
              </div>
              <span className="text-xs text-gray-400 sm:text-sm">hours</span>
            </div>
            <div className="col-span-1 row-span-2 flex basis-1/3 flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="material-icons text-purple-500">schedule</span>
                <span className="text-gray-900">24</span>
              </div>
              <span className="text-xs text-gray-400 sm:text-sm">Month</span>
            </div>
          </div>

          <div className="grid">
            <button className="col-span-1 place-self-stretch rounded-full border border-gray-300 py-3 text-sm text-gray-800 sm:py-4 sm:text-base">
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
