import Image from "next/image";

export default function Home() {
  return (
    <>
      <header className="flex items-center justify-around py-7  ">
        <h1 className=" text-3xl font-extrabold">Matheus Campous</h1>
        <div className="flex gap-15 font-bold">
          <p>home</p>
          <p>sobre</p>
          <p>portiif6lio</p>
          <p>servicos</p>
          <p>resumo</p>
          <p>contato</p>
        </div>
      </header>
      <div className="w-[100vw] h-[90vh] bg-gray-300">
        <div className="w-[50%] h-[100%] bg-yellow-200 flex flex-col p-48 justify-center">
          <h1 className="text-xl font-bold">ola pessoas</h1>
          <p className="text-4xl font-extrabold">EU SOU UM PROGRAMADOR</p>
          <p className="text-xl font-bold">
            Seja bem-vindo ao meu porttifolio website
          </p>
        </div>
        <div>
          <Image
            alt=""
            src="/laptop.jpg"
            width={650}
            height={700}
          />
        </div>
      </div>
    </>
  );
}
