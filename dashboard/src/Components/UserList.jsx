import React from "react";
import { Card, CardContent, List, ListItem, ListItemAvatar, ListItemText, Avatar, Typography } from "@mui/material";

const UserList = () => {
  const characters = [
    {
      name: "Patrick Star",
      role: "SpongeBob’s best friend",
      avatar: "https://cdn.shopify.com/s/files/1/0573/7569/files/best_day_ever_079_1000x.jpg?v=1724059603",
    },
    {
      name: "Squidward Tentacles",
      role: "Neighbor & coworker",
      avatar: "https://images.steamusercontent.com/ugc/2038490505478990155/A4B62625D0A14E8C9665511D7711A9FE4E16677F/?imw=5000&imh=5000&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false",
    },
    {
      name: "Mr. Krabs",
      role: "Boss at the Krusty Krab",
      avatar: "https://static0.srcdn.com/wordpress/wp-content/uploads/2020/04/Spongebob-Mr-Krabs.jpg",
    },
    {
      name: "Sandy Cheeks",
      role: "Scientist & Karate expert",
      avatar: "https://images.squarespace-cdn.com/content/v1/5fbc4a62c2150e62cfcb09aa/1682535993588-7RLZI5JX5RGXU9P73SY1/sandy-cheeks-movie-header.png",
    },
    {
      name: "Plankton",
      role: "Evil genius",
      avatar: "https://a1cf74336522e87f135f-2f21ace9a6cf0052456644b80fa06d4f.ssl.cf2.rackcdn.com/images/characters/large/800/Sheldon-J-Plankton.SpongeBob-SquarePants.webp",
    },
  ];

  return (
    <Card sx={{ mb: 4, backgroundColor: "#E0F2F1" }}>
      <CardContent>
        <Typography variant="h5" gutterBottom sx={{ color: "#004D40" }}>
          Bikini Bottom Friends
        </Typography>
        <List>
          {characters.map((char, i) => (
            <ListItem key={i}>
              <ListItemAvatar>
                <Avatar alt={char.name} src={char.avatar} sx={{ width: 56, height: 56 }} />
              </ListItemAvatar>
              <ListItemText primary={char.name} secondary={char.role} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default UserList;
