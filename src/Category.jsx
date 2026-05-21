import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { FaPastafarianism } from "react-icons/fa";
import { TbSaladFilled } from "react-icons/tb";
import { FaPizzaSlice } from "react-icons/fa";
import { FaHamburger } from "react-icons/fa";

 const Categories=[
    {
        id:1,
        name:"All",
        icon:<TiThSmallOutline  className="w-[60px] h-[60px] text-green-600"/>,
    },
     {
        id:2,
        name:"breakfast",
        icon:<MdFreeBreakfast className="w-[60px] h-[60px] text-green-600" />,
    },
     {
        id:3,
        name:"soups",
        icon:<TbSoupFilled className="w-[60px] h-[60px] text-green-600" />,
    },
     {
        id:4,
        name:"pasta",
        icon:<FaPastafarianism className="w-[60px] h-[60px] text-green-600" />,
    },
     {
        id:5,
        name:"main_course",
        icon:<TbSaladFilled className="w-[60px] h-[60px] text-green-600" />,
    },
     {
        id:6,
        name:"pizza",
        icon:<FaPizzaSlice className="w-[60px] h-[60px] text-green-600" />,
    },
     {
        id:7,
        name:"burger",
        icon:<FaHamburger className="w-[60px] h-[60px] text-green-600" />,
    }
]

export default Categories