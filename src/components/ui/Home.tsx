import MyImage from "./image/Image.png";

export default function Home() {
  return (
    <section id="home" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src={MyImage}
                alt="Kanishka Sharma"
                className="w-80 h-80 object-cover rounded-full shadow-2xl"
              />
              <div className="absolute inset-0 rounded-full ring-4 ring-offset-4 ring-[#0073e6]"></div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <h1
              className="text-4xl md:text-5xl mb-6"
              style={{
                fontFamily: "Arial, sans-serif",
                color: "#797878",
              }}
            >
              Hello, I'm Kanishka
            </h1>

            <div className="space-y-6">
              <p
                className="text-lg leading-relaxed"
                style={{
                  fontFamily: "Arial, sans-serif",
                  color: "#333",
                  lineHeight: "1.8",
                }}
              >
                Final-year Electronics & Telecommunication undergraduate with
                strong problem-solving skills and hands-on experience in
                full-stack development. Skilled in MERN stack and backend
                systems. Solved 300+ DSA problems and participated in national
                hackathons. Seeking to deliver impactful software solutions.
              </p>

              <div className="mt-8">
                <h3
                  className="text-xl mb-4"
                  style={{
                    fontFamily: "Arial, sans-serif",
                    color: "#797878",
                  }}
                >
                  Key Skills
                </h3>
                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                  {[
                    "MERN Stack",
                    "Backend Systems",
                    "DSA",
                    "Problem Solving",
                    "Communication",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-sm transition-colors hover:scale-105"
                      style={{
                        backgroundColor: "#0073e6",
                        color: "white",
                        fontFamily: "Arial, sans-serif",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
