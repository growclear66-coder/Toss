export enum CoinSide {
  HEADS = 'HEADS',
  TAILS = 'TAILS'
}

export interface CoinProps {
  rotation: number;
  isFlipping: boolean;
}

export interface FlipButtonProps {
  onClick: () => void;
  disabled: boolean;
}
