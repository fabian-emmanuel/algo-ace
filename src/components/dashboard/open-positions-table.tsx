import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const positions = [
  {
    ticker: "TSLA",
    shares: 10,
    avgPrice: 175.4,
    currentPrice: 180.2,
    pl: 48.0,
  },
  {
    ticker: "AAPL",
    shares: 25,
    avgPrice: 208.1,
    currentPrice: 214.5,
    pl: 160.0,
  },
  {
    ticker: "NVDA",
    shares: 5,
    avgPrice: 120.5,
    currentPrice: 118.3,
    pl: -11.0,
  },
  {
    ticker: "GOOGL",
    shares: 15,
    avgPrice: 177.9,
    currentPrice: 179.1,
    pl: 18.0,
  },
];

export function OpenPositionsTable() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Open Positions</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Symbol</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Avg. Price</TableHead>
              <TableHead className="text-right">Current Price</TableHead>
              <TableHead className="text-right">P/L ($)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {positions.map((pos) => (
              <TableRow key={pos.ticker}>
                <TableCell className="font-medium">{pos.ticker}</TableCell>
                <TableCell className="text-right">{pos.shares}</TableCell>
                <TableCell className="text-right">${pos.avgPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right">${pos.currentPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant={pos.pl >= 0 ? "default" : "destructive"}
                    className={
                      pos.pl >= 0
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-red-500/20 text-red-400 border-red-500/30"
                    }
                  >
                    {pos.pl.toFixed(2)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
