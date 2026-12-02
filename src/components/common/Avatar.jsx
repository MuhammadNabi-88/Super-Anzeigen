import { initial } from "../../utils/format";

export default function Avatar({ name, src, size = 40 }) {
  return (
    <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.42 }}>
      {src ? <img src={src} alt="" /> : initial(name)}
    </span>
  );
}
