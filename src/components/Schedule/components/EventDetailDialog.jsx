"use client";
import Image from "next/image";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button,
  Grid,
  Box,
} from "@mui/material";
import Close from "@/components/Icons/Close";
import Danger from "@/components/Icons/Danger";

export default function EventDetailDialog({ open, onClose, event }) {
  if (!event) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          bgcolor: "#F9F9F9",
          boxShadow: 3,
          maxWidth: "480px",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontWeight: 600,
          fontSize: "1.1rem",
          background: "#FFF1ED",
        }}
      >
        <div className="flex justify-between w-full">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full mr-2 bg-[#E6001F]"></div>
            {event.title || "N/A"}
          </div>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </div>
      </DialogTitle>

      <DialogContent sx={{ my: "24px" }}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs text-[#7D7D7D] mb-1">
              課程名稱，最多顯示一行，幾個字超過會顯示
            </p>
            <p className="text-xl text-[#292929] truncate max-w-[308px] mb-2">
              N人班別名稱，最多顯示一行，超過顯示成這樣
            </p>
            <p className="text-sm text-gray-500 flex gap-5">
              <span>{event.date}</span> <span>{event.time}</span>
            </p>
          </div>

          <Image src="/images/product-picture.png" width={80} height={80} />
        </div>

        <Box
          display="grid"
          gridTemplateColumns="88px 1fr"
          columnGap="24px"
          rowGap="8px"
          marginBottom="24px"
        >
          <span className="text-gray-500">類型</span>
          <span className="truncate block">
            私人課程/團體課程/期課/線上課程
          </span>

          <span className="text-gray-500">教練</span>
          <p>
            {event.coach}{" "}
            <span className="flex">
              <Danger /> 教練排休
            </span>
          </p>

          <span className="text-gray-500">地點</span>
          <p className="flex gap-3">
            {event.location.map((location) => (
              <span>{location}</span>
            ))}

            <span className="flex">
              <Danger /> 場地排休
            </span>
          </p>

          <span className="text-gray-500">預約人數</span>
          <p className="flex gap-3">10 / 20</p>

          <span className="text-gray-500">課前同意書</span>
          <p className="flex gap-3">已簽 5 份</p>

          <span className="text-gray-500">備註</span>
          <p>無</p>
        </Box>

        <Box display="grid" gridTemplateColumns="1fr 1fr" columnGap="8px">
          <Button
            variant="contained"
            sx={{
              background: "#E6001F",
              boxShadow: "none",
              borderRadius: "16px",
              color: "white",
              height: "54px",
            }}
            onClick={onClose}
          >
            異動行程
          </Button>
          <Button
            variant="outlined"
            sx={{
              background: "white",
              border: "1px solid #7D7D7D",
              borderRadius: "16px",
              color: "#7D7D7D",
            }}
          >
            查看詳情
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
