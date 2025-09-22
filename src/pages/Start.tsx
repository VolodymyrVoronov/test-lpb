import {
  CheckCircle,
  Download,
  Layout,
  LayoutDashboard,
  Palette,
  Smartphone,
} from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "@/constants";
import { useThemeToggle } from "@/hooks/useThemeToggle";

import { BackgroundLines } from "@/components/ui/background-lines";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Logos from "@/components/Logos";

const Start = () => {
  const themeToggle = useThemeToggle();

  return (
    <BackgroundLines className="h-[100svh] w-screen p-2">
      <div className="z-10 grid h-full w-full grid-cols-1 grid-rows-[auto_1fr] place-items-center">
        <header className="z-10">{themeToggle}</header>

        <Card className="border-primary z-10 sm:w-md">
          <CardHeader className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="text-primary h-6 w-6" />
              <CardTitle className="text-2xl font-bold">
                <h1> Landing Page Builder</h1>
              </CardTitle>
            </div>

            <CardDescription>
              <p>
                Create a clean, professional landing page to present your
                services, products, or ideas.
              </p>
            </CardDescription>
          </CardHeader>

          <CardContent className="text-sm">
            <p className="font-semibold">Key features include:</p>
            <ol className="mt-4 flex flex-col gap-3 pl-0">
              <li className="flex items-center gap-2">
                <Layout className="size-5 text-blue-500" />
                Intuitive drag-and-drop editor
              </li>
              <li className="flex items-center gap-2">
                <Smartphone className="size-5 text-purple-500" />
                Fully responsive design
              </li>
              <li className="flex items-center gap-2">
                <Palette className="size-5 text-pink-500" />
                Wide range of customizable themes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="size-5 text-green-500" />
                Generate a static landing page
              </li>
              <li className="flex items-center gap-2">
                <Download className="size-5 text-orange-500" />
                One-click export for any hosting platform
              </li>
            </ol>
          </CardContent>

          <CardFooter className="flex flex-col gap-4">
            <Button asChild className="w-full">
              <Link to={ROUTES.CONSTRUCTOR}>Start Building</Link>
            </Button>

            <Logos />
          </CardFooter>
        </Card>
      </div>
    </BackgroundLines>
  );
};

export default Start;
