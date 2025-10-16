import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const FaqAccordion = () => {
  const faqs = [
    {
      question: "Where does SpongeBob live?",
      answer: "He lives in a pineapple house under the sea in Bikini Bottom.",
    },
    {
      question: "Who is SpongeBob’s best friend?",
      answer: "Patrick Star, the pink starfish who lives under a rock.",
    },
    {
      question: "What is SpongeBob’s job?",
      answer: "He works as a fry cook at the Krusty Krab restaurant.",
    },
    {
      question: "Who is SpongeBob’s pet?",
      answer: "Gary the Snail — he meows like a cat!",
    },
  ];

  return (
    <div>
      <Typography variant="h5" sx={{ mb: 2, color: "#004D40" }}>
        FAQs about SpongeBob
      </Typography>
      {faqs.map((faq, i) => (
        <Accordion key={i}>
          <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />}>
            <Typography sx={{ fontWeight: "bold" }}>{faq.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">{faq.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default FaqAccordion;
