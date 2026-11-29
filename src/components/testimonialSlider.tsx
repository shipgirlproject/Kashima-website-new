const items = [
  {
    name: "Yanga",
    feedback:
      "The huge amount of commands and her high quality music player had me captivated at first sight",
    image:
      "https://cdn.discordapp.com/avatars/234752951887855616/1b4029337c722282e852feff5968875a.png?size=512",
  },
  {
    name: "Hunniphile",
    feedback:
      "It's amazing, hopefully it will still be alive at the end of the day. To whoever is reading this review, I 100% recommend it if you want an aesthetic music bot and more",
    image: "https://kashima.saya.moe/img/testimonial-3.jpg",
  },
  {
    name: "Keitanyan",
    feedback:
      "There is a command for every situation I could think of and it covers anything I could need in terms of utility",
    image:
      "https://cdn.discordapp.com/avatars/292273255346339840/4b6e670470b3606107afe463a5f477be.png?size=512",
  },
  {
    name: "quysan_",
    feedback:
      "Gotta say this is one of the best bots for playing music! tysm devs team",
    image:
      "https://top.gg/_next/image?url=https%3A%2F%2Fimages.discordapp.net%2Favatars%2F478067675097202689%2Fd4f90979240b771a3cde8258fc52d9e9.png%3Fsize%3D512&w=64&q=75",
  },
];

const group = [...items, ...items, ...items];

const Card = ({ item }: { item: (typeof items)[number] }) => (
  <div className="w-[300px] md:w-[350px] flex-shrink-0 px-4">
    <div className="bg-[#323236] rounded-lg shadow-lg w-full p-6 h-[16rem] flex flex-col">
      <div className="flex items-center mb-4">
        <img
          src={item.image}
          alt={item.name}
          className="h-16 w-16 rounded-full border-4 border-[#202023] mr-4 object-cover"
        />
        <h4 className="font-bold text-lg">{item.name}</h4>
      </div>
      <p className="italic text-gray-300 text-[15px] md:text-[1rem] line-clamp-4">
        "{item.feedback}"
      </p>
    </div>
  </div>
);

const TestimonialSlider = () => {
  return (
    <div className="bg-darkGray text-white px-[.5rem] md:px-[3rem] xl:px-[10rem] overflow-hidden">
      <div className="pt-[3rem] container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-[3rem]">
          What Captains Are Saying
        </h2>
      </div>

      <div className="tslider relative w-full overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-10 sm:w-32 bg-gradient-to-r from-darkGray via-darkGray/70 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-10 sm:w-32 bg-gradient-to-l from-darkGray via-darkGray/70 to-transparent pointer-events-none z-10" />

        <div className="flex">
          <div className="tslider-group flex shrink-0 min-w-full">
            {group.map((item, i) => (
              <Card key={`a-${i}`} item={item} />
            ))}
          </div>
          <div
            className="tslider-group flex shrink-0 min-w-full"
            aria-hidden="true"
          >
            {group.map((item, i) => (
              <Card key={`b-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tslider-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-100%); }
        }

        .tslider { --tslider-speed: 60s; }
        @media (min-width: 768px)  { .tslider { --tslider-speed: 45s; } }
        @media (min-width: 1024px) { .tslider { --tslider-speed: 35s; } }
        @media (min-width: 1280px) { .tslider { --tslider-speed: 30s; } }
        @media (min-width: 3440px) { .tslider { --tslider-speed: 20s; } }

        .tslider-group {
          animation: tslider-scroll var(--tslider-speed) linear infinite;
          will-change: transform;
        }
        .tslider:hover .tslider-group {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .tslider-group { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default TestimonialSlider;