import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { tourismCategories, tourismDestinations, TourismDestination } from "../../data/jharkhnadTourismData";
import { 
  TreePine, 
  Search, 
  Filter,
  Star,
  Clock,
  Users,
  MapPin,
  Building,
  Heart,
  Mountain,
  Eye,
  Globe,
  X
} from "lucide-react";

// Tourism category configuration
const categoryConfig = {
  "Nature & Wildlife": { 
    icon: TreePine, 
    color: "text-green-600", 
    bgColor: "bg-green-50",
    coordinates: [23.4378, 85.5815] // Hundru Falls area
  },
  "Historical & Heritage": { 
    icon: Building, 
    color: "text-amber-600", 
    bgColor: "bg-amber-50",
    coordinates: [24.1058, 86.4889] // Maluti area
  },
  "Religious & Spiritual": { 
    icon: Heart, 
    color: "text-purple-600", 
    bgColor: "bg-purple-50",
    coordinates: [24.4839, 86.6969] // Deoghar area
  },
  "Adventure & Trekking": { 
    icon: Mountain, 
    color: "text-blue-600", 
    bgColor: "bg-blue-50",
    coordinates: [24.4945, 86.6928] // Trikut Hills area
  },
  "Cultural & Tribal": { 
    icon: Users, 
    color: "text-orange-600", 
    bgColor: "bg-orange-50",
    coordinates: [24.2691, 87.2223] // Dumka area
  }
};

// Enhanced tourism location with coordinates
interface EnhancedTourismLocation extends TourismDestination {
  coordinates: [number, number];
  categoryName: string;
}

// Generate coordinates for destinations based on their location and category
const generateCoordinatesForDestination = (destination: TourismDestination, categoryName: string): [number, number] => {
  const baseCoords = categoryConfig[categoryName]?.coordinates || [23.6102, 85.2799];
  
  // Location-specific coordinates for all Jharkhand destinations
  const locationMap: { [key: string]: [number, number] } = {
    // Major Cities
    "Ranchi": [23.3441, 85.3096],
    "Jamshedpur": [22.8046, 86.2029],
    "Dhanbad": [23.7957, 86.4304],
    "Bokaro": [23.6693, 85.9548],
    "Deoghar": [24.4839, 86.6969],
    "Hazaribagh": [23.9967, 85.3594],
    "Giridih": [24.1874, 86.2998],
    "Ramgarh": [23.6315, 85.5144],
    "Medininagar": [24.0278, 84.0642],
    "Chaibasa": [22.5562, 85.8090],
    "Dumka": [24.2691, 87.2223],
    "Pakur": [24.6340, 87.8482],
    "Sahebganj": [25.2425, 87.6377],
    "Godda": [24.8267, 87.2142],
    "Jamtara": [23.9628, 86.8080],
    "Latehar": [23.7441, 84.5002], // Betla National Park & Netarhat
    "Gumla": [23.0435, 84.5386],
    "Simdega": [22.6186, 84.5118],
    "Khunti": [23.0717, 85.2773],
    "Saraikela": [22.7050, 85.9239],
    "East Singhbhum": [22.8046, 86.2029],
    "West Singhbhum": [22.5562, 85.8090],
    "Palamu": [23.8644, 84.1908],
    "Garwa": [24.1641, 83.9644],
    "Chatra": [24.2067, 84.8721],
    "Koderma": [24.4681, 85.5998],
    
    // Specific Locations
    "Damodar River": [23.7957, 85.8312], // Various waterfalls
    "Lugu Hill": [24.2691, 87.2223], // Luguburu Ghantabari
    "Chechakeshwar": [24.2500, 87.1500], // Chechaka Dham
    "Massanjore Dam": [24.5047, 87.3242], // Massanjore
    "Heritage Site": [24.1058, 86.4889], // Maluti
    "Maluti": [24.1058, 86.4889], // Malooti Temples
    "Daltonganj": [24.0278, 84.0642], // Palamu Fort
    "Bundu": [23.1647, 85.5889], // Sun Temple
    "Seraikela-Kharsawan": [22.7050, 85.9239] // Chandil Dam
  };
  
  return locationMap[destination.location] || [
    baseCoords[0] + (Math.random() - 0.5) * 0.5, // Add some random variation
    baseCoords[1] + (Math.random() - 0.5) * 0.5
  ];
};

// Create enhanced locations from tourism data
const createEnhancedLocations = (): EnhancedTourismLocation[] => {
  const locations: EnhancedTourismLocation[] = [];
  
  tourismCategories.forEach(category => {
    category.destinations.forEach(destination => {
      locations.push({
        ...destination,
        coordinates: generateCoordinatesForDestination(destination, category.name),
        categoryName: category.name
      });
    });
  });
  
  return locations;
};

const allTourismLocations = createEnhancedLocations();

// Simple Map Component with better error handling
const MapComponent = ({ filteredLocations, setSelectedLocation }: {
  filteredLocations: EnhancedTourismLocation[];
  setSelectedLocation: (location: EnhancedTourismLocation) => void;
}) => {
  const [isMapReady, setIsMapReady] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);
  const [MapContainer, setMapContainer] = useState<any>(null);
  const [TileLayer, setTileLayer] = useState<any>(null);
  const [Marker, setMarker] = useState<any>(null);
  const [Popup, setPopup] = useState<any>(null);

  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') {
      setMapError('Map only works in browser environment');
      return;
    }

    // Import leaflet and setup
    const loadMap = async () => {
      try {
        // First, try to dynamically import everything
        const [leafletModule, reactLeafletModule] = await Promise.all([
          import('leaflet'),
          import('react-leaflet')
        ]);

        // Import CSS
        await import('leaflet/dist/leaflet.css');

        // Fix leaflet default markers
        const L = leafletModule.default || leafletModule;
        if (L.Icon && L.Icon.Default) {
          // Delete the default _getIconUrl to reset it
          delete (L.Icon.Default.prototype as any)._getIconUrl;
          
          // Set new default options
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
            iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
          });
        }

        // Set the components from react-leaflet
        setMapContainer(() => reactLeafletModule.MapContainer);
        setTileLayer(() => reactLeafletModule.TileLayer);
        setMarker(() => reactLeafletModule.Marker);
        setPopup(() => reactLeafletModule.Popup);
        
        setIsMapReady(true);
      } catch (error) {
        console.error('Failed to load map:', error);
        setMapError(`Failed to load map components: ${error instanceof Error ? error.message : 'Unknown error'}`);
      }
    };

    loadMap();
  }, []);

  if (mapError) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/20">
        <div className="text-center p-4">
          <p className="text-red-500 mb-2">Map Loading Error</p>
          <p className="text-sm text-muted-foreground mb-4">{mapError}</p>
          <div className="text-xs mt-2 bg-gray-100 p-2 rounded max-w-md">
            <p className="font-semibold mb-1">To fix this, install required packages:</p>
            <div className="space-y-1">
              <code className="block">npm install leaflet react-leaflet</code>
              <code className="block">npm install -D @types/leaflet</code>
            </div>
          </div>
          <Button 
            className="mt-4"
            onClick={() => window.location.reload()}
            variant="outline"
            size="sm"
          >
            Retry Loading Map
          </Button>
        </div>
      </div>
    );
  }

  if (!isMapReady || !MapContainer || !TileLayer || !Marker || !Popup) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  // Render the map
  return (
    <div className="h-full w-full">
      <MapContainer
        center={[23.6102, 85.2799]}
        zoom={8}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {filteredLocations.map(location => {
          const categoryInfo = categoryConfig[location.categoryName];
          const IconComponent = categoryInfo?.icon || MapPin;
          
          return (
            <Marker
              key={location.id}
              position={location.coordinates}
              eventHandlers={{
                click: () => setSelectedLocation(location),
              }}
            >
              <Popup>
                <div className="w-72">
                  <div className="relative">
                    <img 
                      src={location.image} 
                      alt={location.name}
                      className="w-full h-32 object-cover rounded mb-2"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5JbWFnZSBub3QgZm91bmQ8L3RleHQ+PC9zdmc+';
                      }}
                    />
                    <div className={`absolute top-2 right-2 w-8 h-8 ${categoryInfo?.bgColor || 'bg-primary/10'} rounded-full flex items-center justify-center`}>
                      <IconComponent className={`w-4 h-4 ${categoryInfo?.color || 'text-primary'}`} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-base">{location.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {location.categoryName}
                    </Badge>
                    <p className="text-sm text-gray-600 leading-relaxed">{location.description}</p>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{location.rating} rating</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{location.duration}</span>
                      </div>
                      <div className="flex items-center gap-1 col-span-2">
                        <MapPin className="w-3 h-3" />
                        <span>{location.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mt-2">
                      {location.highlights.slice(0, 3).map(highlight => (
                        <Badge key={highlight} variant="outline" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    <Button 
                      size="sm" 
                      className="w-full mt-2 text-xs"
                      onClick={() => setSelectedLocation(location)}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

// Enhanced Fallback component
const MapFallback = ({ filteredLocations }: { filteredLocations: EnhancedTourismLocation[] }) => (
  <div className="p-6 bg-muted/20 rounded-lg h-full flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold">Location Overview</h3>
      <Badge variant="outline" className="text-xs">
        Map unavailable
      </Badge>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto flex-1">
      {filteredLocations.map(location => (
        <div key={location.id} className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex gap-3">
            <img 
              src={location.image}
              alt={location.name}
              className="w-16 h-16 rounded-lg object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2RkZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSIgZmlsbD0iIzk5OSI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+';
              }}
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm">{location.name}</h4>
              <p className="text-xs text-gray-600 mt-1">{location.categoryName}</p>
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs">{location.rating}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-1">
                {location.highlights.slice(0, 2).map(highlight => (
                  <Badge key={highlight} variant="outline" className="text-xs py-0">
                    {highlight}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
    
    <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
      <p className="text-sm text-blue-700 font-medium mb-2">
        🗺 Enable Interactive Map
      </p>
      <p className="text-xs text-blue-600 mb-2">
        Install the required packages to see locations on an interactive map:
      </p>
      <div className="bg-white p-2 rounded border">
        <code className="text-xs block">npm install leaflet react-leaflet</code>
        <code className="text-xs block">npm install -D @types/leaflet</code>
      </div>
    </div>
  </div>
);

const ExploreTourism = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<EnhancedTourismLocation | null>(null);
  const [selectedTourismCategory, setSelectedTourismCategory] = useState<string>('');

  // Get unique categories and highlights for filters
  const allCategories = [...new Set(allTourismLocations.map(loc => loc.categoryName))];
  const allHighlights = [...new Set(allTourismLocations.flatMap(loc => loc.highlights))];

  // Filter locations based on search and filters
  const filteredLocations = useMemo(() => {
    return allTourismLocations.filter(location => {
      const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           location.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           location.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(location.categoryName);
      
      const matchesHighlight = selectedHighlights.length === 0 || 
                             location.highlights.some(highlight => selectedHighlights.includes(highlight));

      const matchesTourismCategory = selectedTourismCategory === '' || location.categoryName === selectedTourismCategory;

      return matchesSearch && matchesCategory && matchesHighlight && matchesTourismCategory;
    });
  }, [searchTerm, selectedCategories, selectedHighlights, selectedTourismCategory]);

  const handleCategoryFilter = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleHighlightFilter = (highlight: string) => {
    setSelectedHighlights(prev => 
      prev.includes(highlight) 
        ? prev.filter(h => h !== highlight)
        : [...prev, highlight]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-8 h-8 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Explore Jharkhand Tourism
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Discover diverse tourism experiences across the beautiful state of Jharkhand - from nature and wildlife to cultural heritage
          </p>
        </div>
      </div>

      {/* Tourism Statistics */}
      <div className="max-w-7xl mx-auto px-4 -mt-4 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{allTourismLocations.length}</div>
              <div className="text-sm text-blue-700">Total Destinations</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{tourismCategories.length}</div>
              <div className="text-sm text-green-700">Tourism Categories</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">24</div>
              <div className="text-sm text-purple-700">Districts Covered</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{filteredLocations.length}</div>
              <div className="text-sm text-orange-700">Filtered Results</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tourism Category Cards */}
      <div className="max-w-7xl mx-auto p-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Explore by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {tourismCategories.map((category) => {
              const config = categoryConfig[category.name];
              const Icon = config?.icon || TreePine;
              const categoryCount = allTourismLocations.filter(loc => loc.categoryName === category.name).length;
              return (
                <Card 
                  key={category.name}
                  className={`cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-2 ${
                    selectedTourismCategory === category.name ? 'border-primary bg-primary/5 shadow-lg' : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => {
                    setSelectedTourismCategory(
                      selectedTourismCategory === category.name ? '' : category.name
                    );
                  }}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-14 h-14 mx-auto ${config?.bgColor || 'bg-primary/10'} rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110`}>
                      <Icon className={`w-7 h-7 ${config?.color || 'text-primary'}`} />
                    </div>
                    <h3 className="font-semibold text-sm mb-2">{category.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{category.description}</p>
                    <Badge 
                      variant={selectedTourismCategory === category.name ? "default" : "secondary"} 
                      className="text-xs font-medium"
                    >
                      {categoryCount} places
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[calc(100vh-400px)]">
          {/* Filter Sidebar */}
          <div className="lg:col-span-1 space-y-4 h-fit">
            <Card className="sticky top-4">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    Filters
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {filteredLocations.length} results
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search destinations, locations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Quick Category Filters */}
                {selectedTourismCategory && (
                  <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Filtered by: {selectedTourismCategory}</span>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setSelectedTourismCategory('')}
                        className="h-6 w-6 p-0"
                      >
                        ✕
                      </Button>
                    </div>
                  </div>
                )}

                {/* Category Filters */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <TreePine className="w-4 h-4" />
                    Categories
                  </h4>
                  <div className="space-y-3">
                    {allCategories.map((category: string) => {
                      const count = allTourismLocations.filter(loc => loc.categoryName === category).length;
                      const config = categoryConfig[category];
                      return (
                        <label key={category} className="flex items-center space-x-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() => handleCategoryFilter(category)}
                            className="rounded border-gray-300"
                          />
                          <div className="flex items-center gap-2 flex-1">
                            {config && <div className={`w-3 h-3 ${config.bgColor} rounded-full`}></div>}
                            <span className="text-sm group-hover:text-primary transition-colors">{category}</span>
                            <Badge variant="outline" className="text-xs ml-auto">{count}</Badge>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Popular Highlights */}
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Popular Features
                  </h4>
                  <div className="space-y-2">
                    {allHighlights.slice(0, 8).map((highlight: string) => (
                      <label key={highlight} className="flex items-center space-x-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedHighlights.includes(highlight)}
                          onChange={() => handleHighlightFilter(highlight)}
                          className="rounded border-gray-300"
                        />
                        <span className="text-sm group-hover:text-primary transition-colors">{highlight}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {(selectedCategories.length > 0 || selectedHighlights.length > 0 || searchTerm || selectedTourismCategory) && (
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSelectedCategories([]);
                      setSelectedHighlights([]);
                      setSearchTerm('');
                      setSelectedTourismCategory('');
                    }}
                    className="w-full"
                  >
                    Clear All Filters
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Average Rating:</span>
                  <span className="font-medium">
                    {filteredLocations.length > 0 
                      ? (filteredLocations.reduce((sum, loc) => sum + loc.rating, 0) / filteredLocations.length).toFixed(1)
                      : '0'
                    } ⭐
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Top Rated:</span>
                  <span className="font-medium">
                    {filteredLocations.reduce((max, loc) => loc.rating > max.rating ? loc : max, filteredLocations[0])?.name || 'None'}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Section */}
            <Card className="h-96">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Interactive Tourism Map
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {filteredLocations.length} destinations
                    </Badge>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        // Center map on Jharkhand
                        console.log('Centering map on Jharkhand');
                      }}
                    >
                      Reset View
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 h-[calc(100%-80px)]">
                <MapComponent 
                  filteredLocations={filteredLocations}
                  setSelectedLocation={setSelectedLocation}
                />
              </CardContent>
            </Card>

            {/* Destinations Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">
                  {selectedTourismCategory ? `${selectedTourismCategory} Destinations` : 'All Destinations'}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Showing {filteredLocations.length} of {allTourismLocations.length} destinations
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredLocations.map(location => {
                  const categoryInfo = categoryConfig[location.categoryName];
                  const IconComponent = categoryInfo?.icon || MapPin;
                  
                  return (
                    <Card 
                      key={location.id} 
                      className={`cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                        selectedLocation?.id === location.id ? 'ring-2 ring-primary shadow-lg' : ''
                      }`}
                      onClick={() => setSelectedLocation(location)}
                    >
                      <CardContent className="p-0">
                        <div className="relative">
                          <img 
                            src={location.image}
                            alt={location.name}
                            className="w-full h-48 object-cover rounded-t-lg"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE5MiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5JbWFnZSBub3QgZm91bmQ8L3RleHQ+PC9zdmc+';
                            }}
                          />
                          <div className={`absolute top-3 right-3 w-8 h-8 ${categoryInfo?.bgColor || 'bg-primary/10'} rounded-full flex items-center justify-center backdrop-blur-sm`}>
                            <IconComponent className={`w-4 h-4 ${categoryInfo?.color || 'text-primary'}`} />
                          </div>
                          <div className="absolute bottom-3 left-3">
                            <Badge variant="secondary" className="text-xs backdrop-blur-sm">
                              {location.categoryName}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="p-4 space-y-3">
                          <div>
                            <h4 className="font-semibold text-lg mb-1">{location.name}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="w-4 h-4" />
                              <span>{location.location}</span>
                              <Clock className="w-4 h-4 ml-2" />
                              <span>{location.duration}</span>
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                            {location.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{location.rating}</span>
                              <span className="text-sm text-muted-foreground">rating</span>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLocation(location);
                              }}
                            >
                              View Details
                            </Button>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 pt-2 border-t">
                            {location.highlights.slice(0, 3).map(highlight => (
                              <Badge key={highlight} variant="outline" className="text-xs">
                                {highlight}
                              </Badge>
                            ))}
                            {location.highlights.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{location.highlights.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for destination details */}
      {selectedLocation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedLocation(null)}>
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img 
                src={selectedLocation.image}
                alt={selectedLocation.name}
                className="w-full h-64 object-cover rounded-t-lg"
              />
              <Button
                variant="outline"
                size="icon"
                className="absolute top-4 right-4 bg-white/90 hover:bg-white"
                onClick={() => setSelectedLocation(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{selectedLocation.name}</h3>
                <div className="flex items-center gap-4 text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedLocation.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedLocation.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{selectedLocation.rating}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                {selectedLocation.description}
              </p>
              
              <div>
                <h4 className="font-semibold mb-3">Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLocation.highlights.map(highlight => (
                    <Badge key={highlight} variant="outline">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button 
                  onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${selectedLocation.coordinates[0]},${selectedLocation.coordinates[1]}`, '_blank')}
                  className="flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  View on Map
                </Button>
                <Button variant="outline" onClick={() => setSelectedLocation(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreTourism;