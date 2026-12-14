import Head from "next/head";
import Layout from "@/components/Layout";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Política de Privacidade | Pedro Vieira</title>
        <meta
          name="description"
          content="Política de Privacidade."
        />
      </Head>

      <TransitionEffect />

      <main className="w-full dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="Política de Privacidade"
            className="mb-16 !text-6xl lg:!text-5xl sm:!text-4xl"
          />

          <div className="mx-auto max-w-4xl text-lg leading-8">
            <p className="mb-6">
              Os dados pessoais facultados através deste website, correio
              eletrónico, telefone ou redes sociais são utilizados
              exclusivamente para resposta a pedidos de informação e apoio
              informático.
            </p>

            <p className="mb-6">
              A assistência remota é realizada apenas mediante autorização
              prévia do utilizador, podendo a sessão ser interrompida a qualquer
              momento.
            </p>

            <p className="mb-6">
              Os dados fornecidos não são cedidos a terceiros nem utilizados
              para finalidades diferentes das relacionadas com o contacto
              solicitado.
            </p>

            <p className="mb-6">
              Nos termos do Regulamento (UE) 2016/679 (RGPD), o titular dos
              dados poderá solicitar o acesso, retificação ou eliminação dos
              seus dados pessoais.
            </p>

            <p>
              Última atualização: dezembro de 2026.
            </p>
          </div>
        </Layout>
      </main>
    </>
  );
}
