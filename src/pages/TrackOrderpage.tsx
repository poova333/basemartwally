import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { Button } from '@/components/ui/button';

const containerStyle = {
  width: '100%',
  height: '400px',
};

const TrackOrderPage = () => {
  const { orderId } = useParams();
  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const order = orders.find((o: any) => o.id === orderId);

  // Example delivery location (replace with real coords if available)
  const deliveryLocation = { lat: 40.7128, lng: -74.0060 };

  // Driver marker simulation
  const [driverPosition, setDriverPosition] = useState({ lat: 40.7138, lng: -74.005 });

  // Load Google Maps
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'YOUR_GOOGLE_MAPS_API_KEY', // Replace with your key
  });

  // Simulate driver movement
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverPosition((prev) => ({
        lat: prev.lat + 0.00005,
        lng: prev.lng + 0.00005,
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!order) return <p>Order not found.</p>;
  if (!isLoaded) return <p>Loading map...</p>;

  return (
    <div className="max-w-4xl mx-auto py-12 space-y-8">
      <h1 className="text-2xl font-bold mb-4">Track Order #{order.id}</h1>

      {/* Order Details */}
      <div className="bg-card p-6 rounded-2xl shadow-card border space-y-4">
        <p>Status: <span className="font-semibold">{order.status}</span></p>
        <p>Total: <span className="font-semibold">${order.total.toFixed(2)}</span></p>

        <h2 className="font-semibold mt-4 mb-2">Items</h2>
        <ul className="space-y-2">
          {order.items.map((item: any) => (
            <li key={item.id} className="flex justify-between border-b py-2">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <p>${(item.price * item.quantity).toFixed(2)}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Google Map */}
      <div className="rounded-2xl overflow-hidden shadow-card border">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={driverPosition}
          zoom={14}
        >
          <Marker position={driverPosition} label="🚚 Driver" />
          <Marker position={deliveryLocation} label="🏠 Delivery" />
        </GoogleMap>
      </div>

      <div className="flex gap-4 justify-center">
        <Button onClick={() => window.history.back()}>Back</Button>
      </div>
    </div>
  );
};

export default TrackOrderPage;
