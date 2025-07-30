import PropTypes from "prop-types";
import Icon from "./Icons.jsx";
import "./Actions.scss";
// -----------------------------------------
// Action Button ///////////////////////////
// -----------------------------------------

export default function Action({
  children,
  onClick,
  showText,
  buttonText,
  className,
}) {
  return (
    <button className={`Action ${className || ""}`} onClick={onClick}>
      {children} {showText && <p>{buttonText}</p>}
    </button>
  );
}

Action.propTypes = {
  children: PropTypes.node,
  onClick: PropTypes.func.isRequired,
  showText: PropTypes.bool,
  buttonText: PropTypes.string.isRequired,
  className: PropTypes.string,
};

// -----------------------------------------
// Action Tray /////////////////////////////
// -----------------------------------------

Tray.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

export function Tray({ children }) {
  return <div className="ActionTray">{children}</div>;
}

// -----------------------------------------
// Actions /////////////////////////////////
// -----------------------------------------

const ActionPropTypes = {
  onClick: PropTypes.func.isRequired,
  showText: PropTypes.bool,
  buttonText: PropTypes.string,
  className: PropTypes.string,
};

Add.propTypes = ActionPropTypes;

export function DefaultAction({
  onClick,
  showText = false,
  buttonText = "Insert Text",
  className ,
}) {
  return (
    <Action
    
      buttonText={buttonText}
      onClick={onClick}
      showText={showText}
      className={className}
    ></Action>
  );
}

export function Add({
  onClick,
  showText = false,
  buttonText = "Add",
  className,
}) {
  return (
    <Action
      buttonText={buttonText}
      onClick={onClick}
      showText={showText}
      className={className}
    >
      <Icon.Plus />
    </Action>
  );
}

Cancel.propTypes = ActionPropTypes;

export function Cancel({
  onClick,
  showText = false,
  buttonText = "Cancel",
  className,
}) {
  return (
    <Action
      buttonText={buttonText}
      onClick={onClick}
      showText={showText}
      className={className}
    >
      <Icon.Cross />
    </Action>
  );
}

Collapse.propTypes = ActionPropTypes;

export function Collapse({
  onClick,
  showText = false,
  buttonText = "Collapse",
}) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Collapse />
    </Action>
  );
}

Close.propTypes = ActionPropTypes;

export function Close({ onClick, showText = false, buttonText = "Close" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Cross />
    </Action>
  );
}

Delete.propTypes = ActionPropTypes;

export function Delete({ onClick, showText = false, buttonText = "Delete" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Trash />
    </Action>
  );
}

Dismiss.propTypes = ActionPropTypes;

export function Dismiss({ onClick, showText = false, buttonText = "Dismiss" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Cross />
    </Action>
  );
}

Expand.propTypes = ActionPropTypes;

export function Expand({ onClick, showText = false, buttonText = "Expand" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Expand />
    </Action>
  );
}

Favourites.propTypes = ActionPropTypes;

export function Favourites({
  onClick,
  showText = false,
  buttonText = "List favourites",
}) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.RedHeart />
    </Action>
  );
}

ListAll.propTypes = ActionPropTypes;

export function ListAll({
  onClick,
  showText = false,
  buttonText = "List all",
}) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.List />
    </Action>
  );
}

Modify.propTypes = ActionPropTypes;

export function Modify({ onClick, showText = false, buttonText = "Modify" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Pen />
    </Action>
  );
}

No.propTypes = ActionPropTypes;

export function No({ onClick, showText = false, buttonText = "No" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Cross />
    </Action>
  );
}

Submit.propTypes = ActionPropTypes;

export function Submit({
  onClick,
  showText = false,
  buttonText = "Submit",
  className,
}) {
  return (
    <Action
      buttonText={buttonText}
      onClick={onClick}
      showText={showText}
      className={className}
    >
      <Icon.Tick />
    </Action>
  );
}

Subscribe.propTypes = ActionPropTypes;

export function Subscribe({
  onClick,
  showText = false,
  buttonText = "Subscribe",
}) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Tick />
    </Action>
  );
}

Yes.propTypes = ActionPropTypes;

export function Yes({ onClick, showText = false, buttonText = "Yes" }) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Tick />
    </Action>
  );
}

Unsubscribe.propTypes = ActionPropTypes;

export function Unsubscribe({
  onClick,
  showText = false,
  buttonText = "Unsubscribe",
}) {
  return (
    <Action buttonText={buttonText} onClick={onClick} showText={showText}>
      <Icon.Cross />
    </Action>
  );
}

// -----------------------------------------
// Compose Action Object ///////////////////
// -----------------------------------------

Action.Tray = Tray;

Action.DefaultAction = DefaultAction;
Action.Add = Add;
Action.Cancel = Cancel;
Action.Close = Close;
Action.Collapse = Collapse;
Action.Delete = Delete;
Action.Dismiss = Dismiss;
Action.Expand = Expand;
Action.Favourites = Favourites;
Action.ListAll = ListAll;
Action.Modify = Modify;
Action.No = No;
Action.Submit = Submit;
Action.Subscribe = Subscribe;
Action.Yes = Yes;
Action.Unsubscribe = Unsubscribe;
