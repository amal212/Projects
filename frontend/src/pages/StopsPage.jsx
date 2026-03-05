import React, { useState } from 'react';
import { stations } from '../data/mockData';
import { Card, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Bus, Train, MapPin, Search } from 'lucide-react';

const StopsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStations = stations.filter(station =>
        station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        station.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h1 className="text-3xl font-bold">Stops & Stations</h1>
                <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="Search stations..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredStations.map((station) => (
                    <Card key={station.code} className="hover:shadow-md transition-all duration-200">
                        <CardContent className="p-6 flex items-start space-x-4">
                            <div className={`p-3 rounded-full flex-shrink-0 ${station.type === 'train' ? 'bg-orange-100 text-orange-600' :
                                    station.type === 'bus' ? 'bg-blue-100 text-blue-600' :
                                        'bg-purple-100 text-purple-600'
                                }`}>
                                {station.type === 'train' ? <Train size={24} /> :
                                    station.type === 'bus' ? <Bus size={24} /> :
                                        <MapPin size={24} />}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{station.name}</h3>
                                <div className="flex items-center space-x-2 mt-1">
                                    <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600 border border-gray-200">
                                        {station.code}
                                    </span>
                                    <span className="text-xs text-gray-400 capitalize">
                                        {station.type === 'both' ? 'Bus & Train' : station.type}
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredStations.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500">No stations found matching "{searchTerm}".</p>
                </div>
            )}
        </div>
    );
};

export { StopsPage };
