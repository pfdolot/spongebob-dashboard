import React from "react";
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Typography,
  Box,
  Grid,
  Divider,
} from "@mui/material";
import theme from "./theme";

// 🧱 Importing all the components used in the SpongeBob Dashboard
import ProfileCard from "./components/ProfileCard";       // Displays SpongeBob’s main profile
import UserList from "./components/UserList";             // Shows a list of characters
import AvatarBadge from "./Components/AvatarBadge";       // Displays small circular character avatars
import CharacterTable from "./Components/CharacterTable"; // Shows a table of characters and details
import FaqAccordion from "./Components/FaqAccordion";     // Provides collapsible FAQ section

function App() {
  return (
    // 🎨 Apply the custom SpongeBob theme across the app
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* 🌈 Background section with gradient, centered content */}
      <Box
        sx={{
          minHeight: "100vh", // Full viewport height
          width: "100vw",
          background: "linear-gradient(to right, #FFF8DC 50%, #E0FFFF 50%)", // Yellow and light blue
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflowY: "auto",
          p: 2,
        }}
      >
        {/* 🧩 Main white container that holds all dashboard components */}
        <Container
          maxWidth="md"
          sx={{
            backgroundColor: "#ffffff",
            borderRadius: 4,
            boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
            p: 4,
            textAlign: "center",
          }}
        >
          {/* 🧁 Dashboard Title */}
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              color: "#004D40",
              fontWeight: "bold",
              textShadow: "2px 2px #FFD600",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 1,
            }}
          >
            🍍 SpongeBob Dashboard 🌊
          </Typography>

          <Divider sx={{ my: 3 }} />

          {/* 📦 Grid layout for two main columns (Profile + List/Table) */}
          <Grid container spacing={4} justifyContent="center" alignItems="center">
            {/* 🎴 Left side - Profile and Avatars */}
            <Grid item xs={12} md={6}>
              <ProfileCard /> {/* Main character info and buttons */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Character Avatars
                </Typography>
                <AvatarBadge /> {/* Small circular avatars */}
              </Box>
            </Grid>

            {/* 📋 Right side - Character List and Table */}
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Bikini Bottom Characters
              </Typography>
              <UserList /> {/* List of character names or details */}

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Character Roles Table
                </Typography>
                <CharacterTable /> {/* Table of roles and traits */}
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          {/* ❓ FAQ Section */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Frequently Asked Questions
            </Typography>
            <FaqAccordion /> {/* Accordion for questions and answers */}
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;

/*
🟨 Reflection:

Creating the SpongeBob Dashboard helped me understand how React components work together.
The easiest component to use was the ProfileCard because it was simple and only needed props and basic Material-UI elements.
The hardest one was the CharacterTable since it required working with rows, columns, and layout structure.
These components improve user experience by making information organized, interactive, and visually clear.
For example, avatars and cards make the app fun and friendly to use.
Accordions help users find answers easily without cluttering the page.
*/
