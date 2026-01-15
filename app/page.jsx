import { Photo } from "@/components/Photo";
import { Socials } from "@/components/Socials";

const Home = () => {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl text-accent font-medium tracking-wide">
              Software Developer
            </span>
            <h1 className="h1 mb-6 mt-4">
              Hello I'm <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent animate-gradient bg-300%">Pradyumna</span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/80 text-lg leading-relaxed font-light">
              Fact: Earth is the only place in the known universe where you can find chocolate.
            </p>
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <div className="mb-8 xl:mb-0">
                <Socials
                  containerStyles="flex gap-6"
                  iconStyles="w-12 h-12 border border-accent/50 rounded-full flex justify-center items-center text-accent text-lg hover:bg-accent hover:text-primary hover:scale-110 hover:border-accent transition-all duration-300 ease-out backdrop-blur-sm bg-primary/10"
                />
              </div>
            </div>
          </div>

          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Home;
