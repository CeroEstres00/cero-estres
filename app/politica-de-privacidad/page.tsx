import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Política de Privacidad | Ceroestrés Financiero",
  description:
    "Política de privacidad, protección y tratamiento de datos personales de Asesorías en Insolvencia S.A.S.",
}

const C = () => <strong>LA COMPAÑÍA</strong>

const definiciones: [string, string][] = [
  ["Titular", "Persona natural cuyos datos personales son objeto de tratamiento."],
  [
    "Dato Personal",
    "Cualquier información vinculada o que pueda asociarse a una o varias personas naturales determinadas o determinables.",
  ],
  [
    "Dato sensible",
    "Información que afecta la intimidad del Titular o cuyo uso indebido puede generar su discriminación.",
  ],
  [
    "Encargado del Tratamiento",
    "Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros, realice el Tratamiento de Datos Personales por cuenta del responsable del Tratamiento.",
  ],
  [
    "Responsable del Tratamiento",
    "Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros, decide sobre la Base de Datos y/o el Tratamiento de los datos.",
  ],
  [
    "Tratamiento",
    "Cualquier operación o conjunto de operaciones sobre Datos Personales, tales como la recolección, almacenamiento, uso, circulación o supresión.",
  ],
  [
    "Autorización",
    "Consentimiento previo, expreso e informado del Titular para llevar a cabo el Tratamiento de Datos Personales.",
  ],
  [
    "Aviso de Privacidad",
    "Comunicación verbal o escrita generada por el responsable, dirigida al Titular para el Tratamiento de sus Datos Personales, mediante la cual se le informa acerca de la existencia de las Políticas de Tratamiento de información que le serán aplicables, la forma de acceder a las mismas y las finalidades del Tratamiento que se pretende dar a los datos personales.",
  ],
  ["Base de Datos", "Conjunto organizado de Datos Personales que sea objeto de Tratamiento."],
]

const principios: [string, string][] = [
  [
    "Legalidad",
    "El Tratamiento de datos personales se realizará conforme a las disposiciones legales aplicables (Ley Estatutaria 1581 de 2012 y sus decretos reglamentarios).",
  ],
  [
    "Finalidad",
    "Los datos personales recolectados serán utilizados para un propósito específico y explícito el cual debe ser informado al Titular o permitido por la Ley. El Titular será informado de manera clara, suficiente y previa acerca de la finalidad de la información suministrada.",
  ],
  [
    "Libertad",
    "La recolección de los Datos Personales solo podrá ejercerse con la autorización, previa, expresa e informada del Titular.",
  ],
  [
    "Veracidad o Calidad",
    "La información sujeta al Tratamiento de Datos Personales debe ser veraz, completa, exacta, actualizada, comprobable y comprensible.",
  ],
  [
    "Transparencia",
    "En el Tratamiento de Datos Personales se garantiza el derecho del Titular a obtener en cualquier momento y sin restricciones, información acerca de la existencia de datos que le conciernan.",
  ],
  [
    "Acceso y circulación restringida",
    "El Tratamiento de datos personales solo podrá realizarse por las personas autorizadas por el Titular y/o por las personas previstas en la Ley.",
  ],
  [
    "Seguridad",
    "Los Datos Personales sujetos a Tratamiento se manejarán adoptando todas las medidas de seguridad que sean necesarias para evitar su pérdida, adulteración, consulta, uso o acceso no autorizado o fraudulento.",
  ],
]

const finalidades = [
  "Contactar al titular y responder sus solicitudes.",
  "Evaluar su necesidad y ofrecer el servicio o producto adecuado.",
  "Agendar y realizar citas, asesorías o reuniones presenciales o virtuales.",
  "Prestar los servicios o entregar los productos contratados.",
  "Enviar información relacionada con el servicio solicitado.",
  "Enviar información comercial o publicitaria, cuando el titular lo haya autorizado. Puede retirar esta autorización en cualquier momento.",
  "Medir y mejorar nuestras comunicaciones y campañas publicitarias, incluidas las de redes sociales.",
  "Cumplir obligaciones legales, contractuales y requerimientos de autoridades.",
]

const derechos = [
  "Acceder de manera gratuita a sus Datos personales, así como conocerlos, actualizarlos, rectificarlos, corregirlos y suprimirlos, siguiendo los procedimientos establecidos más adelante.",
  "Solicitar y obtener prueba de la autorización concedida para el tratamiento de los Datos personales, excepto en el caso en que ella se presuma por haberse usado mecanismos alternos de comunicación, como lo prevé el artículo 10 del Decreto 1377 de 2013.",
  "Obtener información sobre el uso que se ha dado a su información personal.",
  "Acudir ante las autoridades, especialmente ante la Superintendencia Delegada para la Protección de Datos Personales de la Superintendencia de Industria y Comercio, con el fin de solicitar y exigir el amparo de los derechos que le confieren las Leyes.",
  "Revocar, en cualquier momento, la autorización para el Tratamiento de sus Datos personales, modificarla o condicionarla. Así mismo, solicitar la supresión del dato, su modificación o aclaración, salvo que sea necesaria la información por razones legales o contractuales.",
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-heading text-xl md:text-2xl font-bold text-primary">{title}</h2>
      {children}
    </section>
  )
}

function TermList({ items }: { items: [string, string][] }) {
  return (
    <ul className="space-y-3">
      {items.map(([term, desc]) => (
        <li key={term}>
          <strong className="text-foreground">{term}:</strong> {desc}
        </li>
      ))}
    </ul>
  )
}

export default function PoliticaDePrivacidad() {
  return (
    <>
      <header className="bg-primary">
        <div className="container mx-auto px-4">
          <div className="flex h-23 items-center justify-between">
            <Link href="/" className="flex items-center">
              <Image
                src="/logoParaFondoNegro.avif"
                alt="C3 Logo"
                width={32}
                height={32}
                className="size-22 lg:size-26 object-contain"
                unoptimized
              />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/90 hover:text-secondary transition-colors font-medium"
            >
              <ArrowLeft className="h-5 w-5" />
              Volver al inicio
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-16">
        <article className="max-w-3xl mx-auto space-y-10 text-foreground/80 leading-relaxed text-justify">
          <header className="space-y-6">
            <h1 className="font-heading text-2xl md:text-4xl font-bold text-primary text-left">
              Política de Privacidad, Protección y Tratamiento de Datos Personales de Asesorías en
              Insolvencia S.A.S.
            </h1>
            <p>
              <strong>ASESORÍAS EN INSOLVENCIA S.A.S.</strong> (en adelante la COMPAÑÍA) en ejecución de su
              actividad empresarial, recauda datos personales de terceros, por tal motivo para garantizar los
              derechos constitucionales y legales de las personas que han tenido a bien suministrarnos sus datos y
              de quienes nos los suministren en el futuro, <C /> adopta las siguientes políticas de tratamiento de
              datos personales, en los términos de la ley 1581 de 2012, el Decreto 1377 de 2013, y demás normas que
              los modifiquen.
            </p>
          </header>

          <Section title="1. Definiciones">
            <p>
              De conformidad con la legislación vigente sobre la materia, se establecen las siguientes
              definiciones, las cuales serán aplicadas e implementadas acogiendo los criterios de interpretación
              que garanticen una aplicación sistemática e integral, y en consonancia con los avances tecnológicos,
              la neutralidad tecnológica, y los demás principios y postulados que rigen los derechos fundamentales
              que circundan, orbitan y rodean el derecho de habeas data y protección de datos personales.
            </p>
            <TermList items={definiciones} />
          </Section>

          <Section title="2. Responsable del tratamiento de datos personales">
            <p>
              El responsable del Tratamiento de los datos personales es <C />, con domicilio en Sabaneta,
              Antioquia, Colombia.
            </p>
          </Section>

          <Section title="3. Principios aplicables al tratamiento de datos personales">
            <p>
              Para el Tratamiento de los Datos Personales, <C /> aplicará los principios que se mencionan a
              continuación, los cuales constituyen las reglas a seguir en la recolección, manejo, uso, tratamiento,
              almacenamiento e intercambio, de datos personales:
            </p>
            <TermList items={principios} />
          </Section>

          <Section title="4. Tratamiento al cual serán sometidos los datos">
            <p>
              Los datos y autorizaciones de Tratamiento se recolectarán por medios físicos (suministro de la
              información por parte de los Titulares, de manera telefónica, por escrito, o verbalmente) o
              electrónicos (a través de la página web de LA COMPAÑÍA o la página web del Encargado del Tratamiento
              de los datos que LA COMPAÑÍA designe, así como mediante el uso del correo electrónico de los
              Titulares de tales datos).
            </p>
          </Section>

          <Section title="5. Uso (finalidad) de la información personal recopilada en las bases de datos">
            <ul className="list-disc pl-6 space-y-2">
              {finalidades.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title="6. Derechos que le asisten al titular de la información">
            <p>
              De acuerdo con las normas constitucionales y legales, el Titular de la información recopilada en
              nuestras bases de datos cuenta con las siguientes prerrogativas y derechos, los cuales puede invocar o
              ejercer frente a <C /> o frente a al o los Encargado(s) del Tratamiento de Datos personales que obre
              por cuenta de <C /> como responsable del Tratamiento:
            </p>
            <ul className="space-y-3">
              {derechos.map((item, i) => (
                <li key={i}>
                  <strong className="text-foreground">6.{i + 1}.</strong> {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="7. Deberes de la compañía como responsable del tratamiento de datos personales">
            <p>
              <C /> tiene presente que los Datos Personales son de propiedad de las personas a las que se refieren
              y solamente ellas pueden decidir sobre los mismos. En ese sentido, <C /> hará uso de los Datos
              Personales recolectados únicamente para las finalidades para las que se encuentren debidamente
              facultada y respetando, en todo caso, la normatividad vigente sobre la Protección de Datos
              Personales.
            </p>
          </Section>
        </article>
      </main>

      <Footer />
    </>
  )
}
