import React from "react";
import { Card, CardContent, CardMedia, Typography, Box, Chip, Button } from "@mui/material";

const ProfileCard = () => {
  return (
    <Card sx={{ maxWidth: 345, margin: "auto", mb: 4, backgroundColor: "#E0F7FA" }}>
      <CardMedia
        component="img"
        height="200"
        image="https://cloudfront-us-east-1.images.arcpublishing.com/opb/UODRDCE3KTLWUWUHHRETSAXL7U.jpg"
        alt="SpongeBob SquarePants"
        sx={{ objectFit: "contain", backgroundColor: "#FFF9C4", p: 2 }}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" align="center" sx={{ color: "#00796B" }}>
          SpongeBob SquarePants
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, textAlign: "center" }}>
          SpongeBob lives in a pineapple under the sea and works at the Krusty Krab.  
          He’s cheerful, hardworking, and always ready to spread joy and jellyfish!
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 1, mb: 2 }}>
          <Chip label="Optimistic" color="primary" />
          <Chip label="Friendly" color="secondary" />
          <Chip label="Hardworking" />
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Button variant="contained" color="primary">Play</Button>
          <Button variant="outlined" color="secondary">Share</Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
