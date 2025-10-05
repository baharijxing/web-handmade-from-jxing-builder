import { ShoppingBag, Heart, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export default function Hero() {
  return (
    <section className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmYjkyM2MiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzAtMy4zMTMgMi42ODctNiA2LTZzNi0yLjY4NyA2LTYtMi42ODctNi02LTYtNiAyLjY4Ny02IDYtMi42ODcgNi02IDZ6bTEyIDI0YzAgMy4zMTMtMi42ODcgNi02IDZzLTYgMi42ODctNiA2IDIuNjg3IDYgNiA2IDYtMi42ODcgNi02IDIuNjg3LTYgNi02em0tMjQgMGMwLTMuMzEzIDIuNjg3LTYgNi02czYgMi42ODcgNiA2LTIuNjg3IDYtNiA2LTYtMi42ODctNi02em0wLTI0YzAtMy4zMTMgMi42ODctNiA2LTZzNi0yLjY4NyA2LTYtMi42ODctNi02LTYtNiAyLjY4Ny02IDYtMi42ODcgNi02IDZ6bS0xMiAwYzAtMy4zMTMgMi42ODctNiA2LTZzNi0yLjY4NyA2LTYtMi42ODctNi02LTYtNiAyLjY4Ny02IDYtMi42ODcgNi02IDZ6bTAgMjRjMCAzLjMxMy0yLjY4NyA2LTYgNnMtNiAyLjY4Ny02IDYgMi42ODcgNiA2IDYgNi0yLjY4NyA2LTYgMi42ODctNi02LTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>

      <div className="w-screen container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-orange-200">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-gray-700">100% Handmade with Love</span>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Discover Unique
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
                  Handmade Crafts
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
                Each piece tells a story. Explore our curated collection of artisan-made treasures,
                crafted with passion and attention to every detail.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <ShoppingBag className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Shop Collection
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-orange-300 hover:bg-orange-50 hover:border-orange-400 transition-all duration-300"
              >
                <Heart className="w-5 h-5 mr-2" />
                View Favorites
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Unique Items</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Artisans</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-gray-900">1000+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {/* Top Left */}
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=500&fit=crop"
                    alt="Handmade pottery"
                    className="w-full h-64 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&h=300&fit=crop"
                    alt="Woven basket"
                    className="w-full h-48 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Top Right */}
              <div className="space-y-4 pt-12">
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&h=300&fit=crop"
                    alt="Handmade jewelry"
                    className="w-full h-48 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1576020799627-aeac74d58064?w=400&h=500&fit=crop"
                    alt="Handmade textiles"
                    className="w-full h-64 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-2xl animate-bounce">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
