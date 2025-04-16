"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlayIcon, TvIcon, FilmIcon, SearchIcon } from "lucide-react";

const canais = [
  "SBT HD", "SBT SD", "Globo HD", "Globo SD", "Record HD", "Record SD",
  "Band HD", "Band SD", "RedeTV! HD", "RedeTV! SD", "TV Cultura HD", "TV Cultura SD",
  "TV Brasil HD", "TV Brasil SD", "TV Gazeta HD", "TV Gazeta SD"
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-black text-white p-4 space-y-6">
      <header className="text-center text-4xl font-bold">TV Brasil</header>
      <div className="max-w-xl mx-auto mt-4">
        <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
          <SearchIcon className="w-5 h-5 text-white/70" />
          <Input
            className="bg-transparent border-none focus:outline-none text-white placeholder:text-white/50"
            placeholder="Buscar canais, filmes ou séries..."
          />
        </div>
      </div>
      <Tabs defaultValue="canais" className="w-full max-w-6xl mx-auto">
        <TabsList className="flex justify-center bg-blue-800 rounded-xl p-1">
          <TabsTrigger value="canais" className="flex items-center gap-2">
            <TvIcon className="w-5 h-5" /> Canais
          </TabsTrigger>
          <TabsTrigger value="filmes" className="flex items-center gap-2">
            <FilmIcon className="w-5 h-5" /> Filmes
          </TabsTrigger>
          <TabsTrigger value="series" className="flex items-center gap-2">
            <PlayIcon className="w-5 h-5" /> Séries
          </TabsTrigger>
        </TabsList>
        <TabsContent value="canais">
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {canais.map((canal, i) => (
              <Card key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-md hover:scale-105 transition">
                <CardContent className="p-4">
                  <div className="h-40 bg-gray-700 rounded-xl mb-4" />
                  <h3 className="text-xl font-semibold">{canal}</h3>
                  <p className="text-sm text-gray-300">Transmissão ao vivo e gratuita.</p>
                  <Button className="mt-2 w-full">Assistir</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="filmes">
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-md hover:scale-105 transition">
                <CardContent className="p-4">
                  <div className="h-40 bg-gray-700 rounded-xl mb-4" />
                  <h3 className="text-xl font-semibold">Filme {i + 1}</h3>
                  <p className="text-sm text-gray-300">Assista filmes grátis e sem cadastro.</p>
                  <Button className="mt-2 w-full">Assistir</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="series">
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-md hover:scale-105 transition">
                <CardContent className="p-4">
                  <div className="h-40 bg-gray-700 rounded-xl mb-4" />
                  <h3 className="text-xl font-semibold">Série {i + 1}</h3>
                  <p className="text-sm text-gray-300">Episódios completos sem pagar nada.</p>
                  <Button className="mt-2 w-full">Assistir</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
      <footer className="text-center text-sm text-gray-400 pt-10">
        © 2025 TV Brasil. Todos os direitos reservados.
      </footer>
    </div>
  );
}