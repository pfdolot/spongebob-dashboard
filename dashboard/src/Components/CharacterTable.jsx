import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from "@mui/material";

const CharacterTable = () => {
  const data = [
    { id: 1, name: "SpongeBob SquarePants", role: "Fry Cook", hobby: "Jellyfishing" },
    { id: 2, name: "Patrick Star", role: "Unemployed", hobby: "Sleeping" },
    { id: 3, name: "Squidward Tentacles", role: "Cashier", hobby: "Playing clarinet" },
    { id: 4, name: "Mr. Krabs", role: "Restaurant Owner", hobby: "Counting money" },
    { id: 5, name: "Sandy Cheeks", role: "Scientist", hobby: "Karate & experiments" },
    { id: 5, name: "Plankton", role: "Antagonist and a rival to Mr. Krabs", hobby: "inventor and scientist" },
  ];

  return (
    <TableContainer component={Paper} sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ m: 2, color: "#004D40" }}>
        Character Information
      </Typography>
      <Table>
        <TableHead sx={{ backgroundColor: "#B2EBF2" }}>
          <TableRow>
            <TableCell><b>ID</b></TableCell>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Role</b></TableCell>
            <TableCell><b>Hobby</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((char) => (
            <TableRow key={char.id} hover>
              <TableCell>{char.id}</TableCell>
              <TableCell>{char.name}</TableCell>
              <TableCell>{char.role}</TableCell>
              <TableCell>{char.hobby}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CharacterTable;
