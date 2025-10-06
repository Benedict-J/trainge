import AppBar from "@mui/material/AppBar";
import { Container } from "@mui/material";
import Toolbar from "@mui/material/Toolbar";
import Image from "next/image";

export default function Navbar() {
  return (
    <AppBar
      elevation={0}
      variant="outlined"
      style={{
        background: "white",
        display: "flex",
        justifyContent: "center",
        height: 78,
      }}
      position="sticky"
    >
      <Container maxWidth="xl">
        <Toolbar>
          <Image
            src="/images/anytime-fitness-logo.png"
            width={184}
            height={54}
          />
        </Toolbar>
      </Container>
    </AppBar>
  );
}
