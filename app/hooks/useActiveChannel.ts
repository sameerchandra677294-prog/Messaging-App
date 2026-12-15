import { useEffect, useState } from "react";
import useActivelist from "./UseActiveList";
import { Channel, Members } from "pusher-js";
import { pusherClient } from "../lib/pusher";

export default function useActiveChannel(){

    const {set,add,remove} = useActivelist()
    const[activeChannel, setActivechannel] = useState<Channel | null>(null);

    useEffect(()=>{
        let channel = activeChannel;

        if(!channel){
            channel = pusherClient.subscribe('presence-messenger')

            setActivechannel(channel)
        }

        channel.bind('pusher:subscription_succeeded', (member : Members)=>{
            const initialMembers : string[] = [];

            member.each((member: Record<string , any>) => initialMembers.push(member.id));
            set(initialMembers)
        })

        channel.bind('pusher:member_added', (member : Record<string, any>)=>{
            add(member.id)
        })

        channel.bind('pusher:member_removed', (member : Record<string, any>)=>{
            remove(member.id);
        })

        return ()=>{
            if(activeChannel){
                pusherClient.unsubscribe('presence-messenger');
                setActivechannel(null);
            }
        }
    },[activeChannel,set,add,remove])
    
}