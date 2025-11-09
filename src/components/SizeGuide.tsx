import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Ruler } from "lucide-react";

export const SizeGuide = () => {
  const sizeData = [
    { eu: "35-36", us: "4-5", uk: "2.5-3.5", size: "S" },
    { eu: "37-38", us: "5.5-6.5", uk: "4-5", size: "S-M" },
    { eu: "39-40", us: "7-8", uk: "5.5-6.5", size: "M" },
    { eu: "41-42", us: "8.5-9.5", uk: "7-8", size: "L" },
    { eu: "43-44", us: "10-11", uk: "8.5-9.5", size: "L-XL" },
    { eu: "45-46", us: "11.5-12.5", uk: "10-11", size: "XL" },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full gap-2">
          <Ruler className="w-4 h-4" />
          Size Guide
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Size Guide</DialogTitle>
          <DialogDescription>
            Find your perfect fit with our size conversion chart
          </DialogDescription>
        </DialogHeader>
        
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold">EU Size</TableHead>
                <TableHead className="text-center font-bold">US Size</TableHead>
                <TableHead className="text-center font-bold">UK Size</TableHead>
                <TableHead className="text-center font-bold">Standard Size</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sizeData.map((row) => (
                <TableRow key={row.eu}>
                  <TableCell className="text-center font-medium">{row.eu}</TableCell>
                  <TableCell className="text-center">{row.us}</TableCell>
                  <TableCell className="text-center">{row.uk}</TableCell>
                  <TableCell className="text-center font-semibold">{row.size}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 p-4 bg-muted rounded-lg">
          <h4 className="font-semibold mb-2">Size Tips:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• All insoles are trimmable - cut along the dotted line for a perfect fit</li>
            <li>• If you're between sizes, we recommend sizing up</li>
            <li>• Measure your foot length for the most accurate size</li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
};
