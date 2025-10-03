export const mockRouteData = {
  generateRoutes: (origin, destination) => {
    const routes = [
      {
        routeId: '1',
        origin,
        destination,
        totalCost: 4.50,
        totalDuration: 28,
        departureTime: '5:15 PM',
        arrivalTime: '5:43 PM',
        liveStatus: 'on-time',
        crowdingLevel: 'medium',
        carbonFootprint: 2.3,
        savings: 8.50,
        segments: [
          {
            transportMode: 'walk',
            provider: 'Walk to Station',
            departureTime: '5:15 PM',
            arrivalTime: '5:20 PM',
            duration: 5,
            cost: 0,
            crowdingLevel: null,
            delayPrediction: 0
          },
          {
            transportMode: 'metro',
            provider: 'Metro Line 1',
            departureTime: '5:22 PM',
            arrivalTime: '5:35 PM',
            duration: 13,
            cost: 2.75,
            crowdingLevel: 'high',
            delayPrediction: 0,
            liveVehiclePosition: true
          },
          {
            transportMode: 'bus',
            provider: 'Express Bus 42',
            departureTime: '5:38 PM',
            arrivalTime: '5:40 PM',
            duration: 2,
            cost: 1.75,
            crowdingLevel: 'low',
            delayPrediction: 0,
            liveVehiclePosition: true
          },
          {
            transportMode: 'walk',
            provider: 'Walk to Destination',
            departureTime: '5:40 PM',
            arrivalTime: '5:43 PM',
            duration: 3,
            cost: 0,
            crowdingLevel: null,
            delayPrediction: 0
          }
        ]
      },
      {
        routeId: '2',
        origin,
        destination,
        totalCost: 12.50,
        totalDuration: 18,
        departureTime: '5:17 PM',
        arrivalTime: '5:35 PM',
        liveStatus: 'on-time',
        crowdingLevel: 'low',
        carbonFootprint: 8.1,
        segments: [
          {
            transportMode: 'rideshare',
            provider: 'Uber',
            departureTime: '5:17 PM',
            arrivalTime: '5:35 PM',
            duration: 18,
            cost: 12.50,
            crowdingLevel: 'low',
            delayPrediction: 0,
            liveVehiclePosition: true
          }
        ]
      },
      {
        routeId: '3',
        origin,
        destination,
        totalCost: 6.25,
        totalDuration: 32,
        departureTime: '5:13 PM',
        arrivalTime: '5:45 PM',
        liveStatus: 'delayed',
        crowdingLevel: 'medium',
        carbonFootprint: 3.4,
        segments: [
          {
            transportMode: 'walk',
            provider: 'Walk to Bus Stop',
            departureTime: '5:13 PM',
            arrivalTime: '5:18 PM',
            duration: 5,
            cost: 0,
            crowdingLevel: null,
            delayPrediction: 0
          },
          {
            transportMode: 'bus',
            provider: 'City Bus 15',
            departureTime: '5:20 PM',
            arrivalTime: '5:35 PM',
            duration: 15,
            cost: 2.25,
            crowdingLevel: 'medium',
            delayPrediction: 8,
            liveVehiclePosition: true
          },
          {
            transportMode: 'train',
            provider: 'Regional Train',
            departureTime: '5:40 PM',
            arrivalTime: '5:42 PM',
            duration: 2,
            cost: 4.00,
            crowdingLevel: 'low',
            delayPrediction: 0,
            liveVehiclePosition: true
          },
          {
            transportMode: 'walk',
            provider: 'Walk to Destination',
            departureTime: '5:42 PM',
            arrivalTime: '5:45 PM',
            duration: 3,
            cost: 0,
            crowdingLevel: null,
            delayPrediction: 0
          }
        ]
      },
      {
        routeId: '4',
        origin,
        destination,
        totalCost: 2.00,
        totalDuration: 45,
        departureTime: '5:10 PM',
        arrivalTime: '5:55 PM',
        liveStatus: 'on-time',
        crowdingLevel: 'low',
        carbonFootprint: 0.8,
        savings: 10.50,
        segments: [
          {
            transportMode: 'bike',
            provider: 'CityBike Share',
            departureTime: '5:10 PM',
            arrivalTime: '5:25 PM',
            duration: 15,
            cost: 0,
            crowdingLevel: null,
            delayPrediction: 0
          },
          {
            transportMode: 'metro',
            provider: 'Metro Line 2',
            departureTime: '5:28 PM',
            arrivalTime: '5:48 PM',
            duration: 20,
            cost: 2.00,
            crowdingLevel: 'low',
            delayPrediction: 0,
            liveVehiclePosition: true
          },
          {
            transportMode: 'walk',
            provider: 'Walk to Destination',
            departureTime: '5:48 PM',
            arrivalTime: '5:55 PM',
            duration: 7,
            cost: 0,
            crowdingLevel: null,
            delayPrediction: 0
          }
        ]
      }
    ];

    return routes;
  }
};