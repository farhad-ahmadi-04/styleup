import Container from "@/components/layout/container";
import { Spinner } from "@/components/ui/spinner";

function Loading() {
  return (
    <section>
      <Container className="flex items-center justify-center h-[calc(100vh-100px)]">
        <Spinner className="size-6 lg:size-12 text-amber-500" />
      </Container>
    </section>
  );
}

export default Loading;
