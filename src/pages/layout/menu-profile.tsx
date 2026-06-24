import { Avatar } from "@mui/material";
import { green } from "@mui/material/colors";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

export default function MenuProfile() {
  return (
    <Avatar sx={{ bgcolor: green[500] }}>
      <PersonRoundedIcon />
    </Avatar>
  );
}
