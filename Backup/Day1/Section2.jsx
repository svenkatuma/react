import Card from "./Component/Card";

function Section2() {
  return (
    <div className="Section2">
        <Card
          icon=""
          title=""
          discription="" 
        />
         <Card 
          icon="fa-solid fa-car fa-5x"
          title="Car Loan"
          description="Affordable car loan plans"
        />
         <Card 
          icon="fa-solid fa-bike fa-5x"
          title="Bike Loan"
          description="Two wheeler loan at best price"
        />
    </div>
  )
}

export default Section2;
