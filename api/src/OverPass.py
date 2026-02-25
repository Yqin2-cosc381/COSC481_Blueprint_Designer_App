from geopy.geocoders import Nominatim
from geopy.extra.rate_limiter import RateLimiter
import overpy
import asyncio

class Overpass:
    def __init__(self):
        self.geolocator = Nominatim(user_agent="Skyline_Blueprint_App_v1.0 (yqin2@emich.edu)")
        # This wrapper ensures we never exceed 1 request per second
        self.geocode = RateLimiter(self.geolocator.geocode, min_delay_seconds=1, max_retries=2)
        self.api = overpy.Overpass()
    
    def get_blueprint_with_address(self, address: str):
        location = self.geocode(address)
        if not location:
            return None

            # add (._; >;); to "recurse down" and include all node data
            # This is required for overpy to link coordinates to way.nodes
        query = f"""
        [out:json][timeout:90];
        (
            way["building"](around:20, {location.latitude}, {location.longitude});
        );
        (._; >;);
        out body; 
        """
        result = self.api.query(query)
        blueprints = []
        
        for way in result.ways:
            # This will now work without error because the nodes are in the result
            nodes = [{"lat": float(node.lat), "lon": float(node.lon)} for node in way.nodes]
            
            blueprints.append({
                "id": way.id,
                "type": way.tags.get("building", "unknow"),
                "levels": way.tags.get("building:levels", "1"),
                "geometry": nodes
            })
        return {"buildings": blueprints}

    async def get_blueprint_with_address_async(self, address: str):
        loop = asyncio.get_event_loop()
        # Offload the blocking _sync_fetch_logic to a separate thread
        return await loop.run_in_executor(None, self.get_blueprint_with_address, address)
