import Head from "next/head";

export default function PVieiraITPrivacy() {
  return (
    <>
      <Head>
        <title>
          Política de Privacidade | Pedro Vieira - A simplicidade em soluções informáticas
        </title>

        <meta
          name="description"
          content="Política de Privacidade da página Facebook Pedro Vieira - A simplicidade em soluções informáticas."
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </Head>

      <main
        style={{
          minHeight: "100vh",
          backgroundColor: "#f0f2f5",
          padding: "20px",
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          color: "#1c1e21",
        }}
      >
        <div
          style={{
            maxWidth: "850px",
            margin: "0 auto",
            background: "#ffffff",
            borderRadius: "12px",
            padding: "clamp(20px, 5vw, 40px)",
            boxShadow: "0 1px 3px rgba(0,0,0,.12)",
          }}
        >
          <div
            style={{
              borderBottom: "3px solid #1877f2",
              paddingBottom: "16px",
              marginBottom: "32px",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                color: "#1877f2",
              }}
            >
              Política de Privacidade
            </h1>

            <p
              style={{
                marginTop: "10px",
                color: "#65676b",
                fontSize: "1rem",
              }}
            >
              Pedro Vieira - A simplicidade em soluções informáticas
            </p>
          </div>

          <p>
            Esta política aplica-se à página Facebook
            <strong>
              {" "}
              Pedro Vieira - A simplicidade em soluções informáticas
            </strong>{" "}
            e aos meios de contacto associados.
          </p>

          <p>
            Os dados pessoais facultados através do Facebook, Messenger,
            correio eletrónico, telefone ou outros meios de contacto são
            utilizados exclusivamente para responder a pedidos de informação,
            apoio técnico ou assistência informática.
          </p>

          <p>
            A assistência remota é realizada apenas mediante autorização prévia
            do utilizador.
          </p>

          <p>
            Durante uma sessão de assistência remota poderão ser visualizadas
            informações presentes no equipamento do utilizador relacionadas com
            o problema comunicado.
          </p>

          <p>
            O utilizador pode interromper a sessão remota a qualquer momento.
          </p>

          <p>
            Os dados facultados não são vendidos nem utilizados para fins
            comerciais alheios ao pedido efetuado.
          </p>

          <p>
            A manutenção de cópias de segurança dos dados e ficheiros continua a
            ser da responsabilidade do utilizador.
          </p>

          <p>
            Poderá solicitar esclarecimentos sobre os dados pessoais que tenha
            facultado e pedir a respetiva correção ou eliminação, quando
            aplicável.
          </p>

          <div
            style={{
              marginTop: "32px",
              padding: "20px",
              backgroundColor: "#f7f8fa",
              borderRadius: "8px",
              border: "1px solid #e4e6eb",
            }}
          >
            <strong>Contacto para questões de privacidade</strong>

            <p
              style={{
                marginTop: "10px",
                marginBottom: 0,
              }}
            >
              <a
                href="mailto:pvieiracoding@gmail.com"
                style={{
                  color: "#1877f2",
                  textDecoration: "none",
                }}
              >
                pvieiracoding@gmail.com
              </a>
            </p>
          </div>

          <hr
            style={{
              margin: "30px 0",
              border: 0,
              borderTop: "1px solid #e4e6eb",
            }}
          />

          <p
            style={{
              color: "#65676b",
              fontSize: "0.9rem",
              marginBottom: 0,
            }}
          >
            Última atualização: dezembro de 2026.
          </p>
        </div>
      </main>
    </>
  );
}
