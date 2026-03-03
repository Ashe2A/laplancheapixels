import { Container } from "@mui/material";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppHeader />
      <Container sx={{ mt: 4, mb: 4 }}>{children}</Container>
      <AppFooter />
    </>
  );
}
