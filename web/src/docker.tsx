import { Button, Tooltip, Card } from "@heroui/react";
import { BrickWall,Sofa, DoorClosed,BedSingle  } from 'lucide-react'

export const Docker = () => {
    const dockItems = [
        { label: "Wall", icon:(<BrickWall/>)},
        { label: "Sofa", icon: (<Sofa/>) },
        { label: "Door", icon:< DoorClosed/>},
        { label: "Bed", icon: <BedSingle/> },
    ];

    return (
        <div className="relative h-full w-full">
            <div className="absolute right-4 top-1/6 -translate-y-1/2 ">
                <Card className="p-2 backdrop-blur-md bg-white/20 border-white/30 rounded-2xl shadow-xl">
                    <Card.Header className="flex justify-center py-2 px-3">
                        <p className="text-tiny font-bold uppercase text-default-500 tracking-wider">
                            Objects
                        </p>
                    </Card.Header>
                    <div className="grid grid-cols-3 gap-2">
                        {dockItems.map((item) => (
                            <Tooltip
                                key={item.label}
                                closeDelay={5}
                            >
                                <Tooltip.Trigger>
                                    <Button
                                        isIconOnly
                                        variant="primary"
                                        className="transition-transform duration-200 hover:scale-120 active:scale-90"
                                    >
                                        {item.icon}
                                    </Button>
                                </Tooltip.Trigger>

                                <Tooltip.Content>
                                    {item.label}
                                </Tooltip.Content>
                            </Tooltip>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Docker