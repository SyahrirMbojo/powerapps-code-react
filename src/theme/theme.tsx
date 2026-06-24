import {
  autocompleteClasses,
  Box,
  createTheme,
  darkScrollbar,
  Paper,
  responsiveFontSizes,
  type PaletteColorOptions,
} from "@mui/material";
import { paperColorDark, paperColorLight } from "../components/custom-css";

const oliveColor: PaletteColorOptions = {
  light: "#c5e060",
  main: "#90b802",
  dark: "#6e8c01",
};

export const createdTheme = () =>
  responsiveFontSizes(
    createTheme({
      cssVariables: {
        colorSchemeSelector: "class",
        cssVarPrefix: "secret",
        disableCssColorScheme: true,
      },
      colorSchemes: {
        light: {
          palette: {
            background: {
              default: "hsl(0, 0%, 100%)",
            },
            primary: oliveColor,
          },
        },
        dark: {
          palette: {
            background: {
              default: "hsl(220, 30%, 5%)",
            },
            primary: oliveColor,
          },
        },
      },
      components: {
        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
          styleOverrides: {
            root: {
              textTransform: "none",
              borderRadius: 10,
            },
          },
        },
        MuiTextField: {
          defaultProps: {
            variant: "outlined",
            size: "small",
          },
        },
        MuiOutlinedInput: {
          styleOverrides: {
            root: {
              borderRadius: 10,
            },
          },
        },
        MuiPaper: {
          defaultProps: {
            elevation: 0,
          },
          styleOverrides: {
            root: ({ theme }) => [
              {
                borderRadius: 15,
                backgroundColor: paperColorLight,
                border: "none",
              },
              theme.applyStyles("dark", {
                backgroundColor: paperColorDark,
              }),
            ],
          },
        },
        MuiCssBaseline: {
          styleOverrides: (theme) => ({
            body: theme.palette.mode === "dark" ? darkScrollbar() : null,
          }),
        },
        MuiAutocomplete: {
          defaultProps: {
            slots: {
              paper(props) {
                return (
                  <Paper
                    elevation={1}
                    sx={{ borderRadius: 2.5, pl: 0, pr: 0 }}
                    {...props}
                  />
                );
              },
            },
            renderOption(props, option, state, ownerState) {
              const { key, ...optionProps } = props;
              return (
                <Box
                  key={key}
                  sx={{
                    borderRadius: "8px",
                    margin: "5px",
                    [`&.${autocompleteClasses.option}`]: {
                      padding: "8px",
                    },
                  }}
                  component="li"
                  {...optionProps}
                >
                  {ownerState.getOptionLabel(option)}
                </Box>
              );
            },
          },
        },
        MuiDivider: {
          styleOverrides: {
            root: {
              color: "grey",
            },
          },
        },
        MuiTab: {
          styleOverrides: {
            root: {
              textTransform: "none",
              fontWeight: "bold",
            },
          },
        },
      },
    }),
  );
