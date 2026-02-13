// Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY, 
  role VARCHAR(50) CHECK (role IN ('admin', 'customer')),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(50) NOT NULL UNIQUE,
  password TEXT NOT NULL,
  phone VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
// Vehicles Table
CREATE TABLE vehicles (
  id UUID PRIMARY KEY,
  vehicle_name VARCHAR(50) NOT NULL,
  vehicle_type VARCHAR(20) NOT NULL CHECK (vehicle_type IN ('car', 'bike', 'truck')),
  model VARCHAR(20) NOT NULL,
  registration_number VARCHAR(20) NOT NULL UNIQUE,
  rental_price_per_day INT NOT NULL CHECK (rental_price_per_day > 0),
  vehicle_status VARCHAR(20) NOT NULL 
    DEFAULT 'available'
    CHECK (vehicle_status IN ('available', 'rented', 'maintenance')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
// Bookings table
CREATE TABLE bookings (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  vehicle_id UUID REFERENCES vehicles(id),
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE NOT NULL DEFAULT CURRENT_DATE,
  booking_status VARCHAR(20) NOT NULL 
    CHECK (booking_status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  total_cost INT CHECK (total_cost > 0)
);









