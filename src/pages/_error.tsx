import { NextPageContext } from "next";


function ErrorPage({

statusCode

}:{

statusCode:number

}){


return(

<div className="
text-center
py-20
">


<h1 className="
text-5xl
font-bold
">

{statusCode}

</h1>


<p className="mt-5">

Something went wrong

</p>


</div>

);

}



ErrorPage.getInitialProps = 
({

res,

err

}:NextPageContext)=>{


const statusCode =
res?.statusCode ??
err?.statusCode ??
500;



return {

statusCode

};


}



export default ErrorPage;