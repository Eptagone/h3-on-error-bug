import { serve } from "h3";
import app from "./app";

serve(app, { port: 3000 });
