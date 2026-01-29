import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import "./InfoBox.css";

import Typography from "@mui/material/Typography";
export default function InfoBox({ info }) {
  const INIT_URL =
    "https://images.unsplash.com/photo-1702041763292-af273fa7ffc3?w=600&auto=format&fit=crop&q=60";

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={INIT_URL}
            title="Weather image"
          />
          <CardContent>
            <Typography gutterBottom variant="h5">
              {info.city}
            </Typography>

            <Typography variant="body2" color="text.secondary" component="span">
              <p>Temperature = {info.temp}&deg;C</p>
              <p>Humidity = {info.humidity}</p>
              <p>Max Temp = {info.tempMax}&deg;C</p>
              <p>Min Temp = {info.tempMin}&deg;C</p>
              <p>
                Weather can be described as = <i>{info.weather} </i>and Feels
                like = {info.feelsLike}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
