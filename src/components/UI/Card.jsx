import "./Card.scss";
export function CardContainer(props) {
  return <div className="cardContainer"> {props.children}</div>;
}
export function ProposalCardContainer(props) {
  return <div className="proposalCardContainer"> {props.children}</div>;
}
export function ProposalInnerCardContainer(props) {
  return <div className="proposalInnerCardContainer"> {props.children}</div>;
}
export function Card(props) {
  return <div className="card">{props.children}</div>;
}
export default Card;
