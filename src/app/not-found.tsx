import { Button, Container } from "@/components/ui";
export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <h1 className="font-display text-5xl font-extrabold text-slate-900">404</h1>
      <p className="mt-3 text-slate-600">This page doesn&apos;t exist.</p>
      <div className="mt-6"><Button href="/">Back to home</Button></div>
    </Container>
  );
}
