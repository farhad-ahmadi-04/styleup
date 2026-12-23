import Authentication from "@/components/auth/athentication";
import Container from "@/components/layout/container";

export default async function EmailPasswordPage() {
  return (
    <section>
      <Container className="flex justify-center my-10 lg:my-30">
        <Authentication />
      </Container>
    </section>
  );
}
