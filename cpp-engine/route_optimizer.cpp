// Greedy nearest-stop route planner for RiderFleet delivery dispatch.
// Input: depot latitude longitude, then stop_id latitude longitude on each following line.
// This is a distance heuristic, not a traffic-aware or globally optimal routing engine.
// Build: g++ -std=c++20 -O2 -Wall -Wextra -pedantic route_optimizer.cpp -o route_optimizer
// Run:   printf "DEPOT 29.3956 71.6836\nA 29.40 71.69\nB 29.41 71.70\n" | ./route_optimizer
#include <cmath>
#include <iostream>
#include <limits>
#include <sstream>
#include <string>
#include <vector>

constexpr double kPi = 3.14159265358979323846;
static double radians(double degrees) { return degrees * kPi / 180.0; }
static double distanceKm(double lat1, double lon1, double lat2, double lon2) {
    const double dLat = radians(lat2 - lat1), dLon = radians(lon2 - lon1);
    const double a = std::sin(dLat / 2) * std::sin(dLat / 2) +
        std::cos(radians(lat1)) * std::cos(radians(lat2)) *
        std::sin(dLon / 2) * std::sin(dLon / 2);
    return 6371.0 * 2.0 * std::atan2(std::sqrt(a), std::sqrt(1.0 - a));
}
struct Point { std::string id; double lat = 0, lon = 0; };
int main() {
    std::string line;
    if (!std::getline(std::cin, line)) { std::cerr << "Provide a depot row first\n"; return 2; }
    Point current;
    { std::stringstream row(line); if (!(row >> current.id >> current.lat >> current.lon)) {
        std::cerr << "Invalid depot row\n"; return 2; } }
    std::vector<Point> stops;
    while (std::getline(std::cin, line)) {
        if (line.empty()) continue;
        std::stringstream row(line); Point p;
        if (!(row >> p.id >> p.lat >> p.lon) || std::abs(p.lat) > 90 || std::abs(p.lon) > 180) {
            std::cerr << "Skipping invalid stop row\n"; continue;
        }
        stops.push_back(p);
    }
    std::vector<bool> visited(stops.size(), false);
    double total = 0;
    std::cout << "Route: " << current.id;
    for (std::size_t step = 0; step < stops.size(); ++step) {
        std::size_t nearest = stops.size();
        double best = std::numeric_limits<double>::max();
        for (std::size_t i = 0; i < stops.size(); ++i) if (!visited[i]) {
            const double d = distanceKm(current.lat, current.lon, stops[i].lat, stops[i].lon);
            if (d < best) { best = d; nearest = i; }
        }
        if (nearest == stops.size()) break;
        visited[nearest] = true; total += best; current = stops[nearest];
        std::cout << " -> " << current.id << " (" << best << " km)";
    }
    std::cout << "\nEstimated straight-line distance: " << total << " km\n";
    return 0;
}
