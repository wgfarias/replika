"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useThemeColors } from "triad-ui";

export default function LoginPage() {
  const colors = useThemeColors();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: integrar com Supabase Auth
    console.log("Login", { email, password });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: colors.background.default,
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: 400,
          p: 3,
          bgcolor: colors.background.paper,
          border: `1px solid ${colors.border}`,
          borderRadius: "12px",
          boxShadow: 1,
        }}
      >
        <Typography
          component="h1"
          variant="h5"
          sx={{
            mb: 2,
            color: colors.text.primary,
            fontWeight: 600,
          }}
        >
          Entrar
        </Typography>

        <TextField
          fullWidth
          label="E-mail"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          size="medium"
          required
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          size="medium"
          required
          sx={{ mb: 3 }}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          sx={{
            bgcolor: colors.accent.main,
            "&:hover": {
              bgcolor: colors.accent.dark,
            },
          }}
        >
          Entrar
        </Button>
      </Box>
    </Box>
  );
}
