
import React, { useState, useEffect,useRef } from 'react';
import { ethers } from 'ethers';
import { ShoppingCart, Plus, User, Wallet, Eye, Grid, Upload, RotateCcw, Star, TrendingUp, Activity } from 'lucide-react';


const CONTRACT_ABI = [
		{
			"inputs": [],
			"stateMutability": "nonpayable",
			"type": "constructor"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "sender",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"internalType": "address",
					"name": "owner",
					"type": "address"
				}
			],
			"name": "ERC721IncorrectOwner",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "operator",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "ERC721InsufficientApproval",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "approver",
					"type": "address"
				}
			],
			"name": "ERC721InvalidApprover",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "operator",
					"type": "address"
				}
			],
			"name": "ERC721InvalidOperator",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "owner",
					"type": "address"
				}
			],
			"name": "ERC721InvalidOwner",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "receiver",
					"type": "address"
				}
			],
			"name": "ERC721InvalidReceiver",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "sender",
					"type": "address"
				}
			],
			"name": "ERC721InvalidSender",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "ERC721NonexistentToken",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "owner",
					"type": "address"
				}
			],
			"name": "OwnableInvalidOwner",
			"type": "error"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "account",
					"type": "address"
				}
			],
			"name": "OwnableUnauthorizedAccount",
			"type": "error"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "address",
					"name": "owner",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "approved",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "Approval",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "address",
					"name": "owner",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "operator",
					"type": "address"
				},
				{
					"indexed": false,
					"internalType": "bool",
					"name": "approved",
					"type": "bool"
				}
			],
			"name": "ApprovalForAll",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": false,
					"internalType": "uint256",
					"name": "_fromTokenId",
					"type": "uint256"
				},
				{
					"indexed": false,
					"internalType": "uint256",
					"name": "_toTokenId",
					"type": "uint256"
				}
			],
			"name": "BatchMetadataUpdate",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": false,
					"internalType": "uint256",
					"name": "_tokenId",
					"type": "uint256"
				}
			],
			"name": "MetadataUpdate",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "owner",
					"type": "address"
				},
				{
					"indexed": false,
					"internalType": "uint256",
					"name": "price",
					"type": "uint256"
				}
			],
			"name": "NFTListed",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "owner",
					"type": "address"
				},
				{
					"indexed": false,
					"internalType": "string",
					"name": "tokenURI",
					"type": "string"
				}
			],
			"name": "NFTMinted",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "buyer",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "seller",
					"type": "address"
				},
				{
					"indexed": false,
					"internalType": "uint256",
					"name": "price",
					"type": "uint256"
				}
			],
			"name": "NFTSold",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "owner",
					"type": "address"
				}
			],
			"name": "NFTUnlisted",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "address",
					"name": "previousOwner",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "newOwner",
					"type": "address"
				}
			],
			"name": "OwnershipTransferred",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "address",
					"name": "from",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "address",
					"name": "to",
					"type": "address"
				},
				{
					"indexed": true,
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "Transfer",
			"type": "event"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "to",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "approve",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "owner",
					"type": "address"
				}
			],
			"name": "balanceOf",
			"outputs": [
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "buyNFT",
			"outputs": [],
			"stateMutability": "payable",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "getAllListedTokens",
			"outputs": [
				{
					"internalType": "uint256[]",
					"name": "",
					"type": "uint256[]"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "getApproved",
			"outputs": [
				{
					"internalType": "address",
					"name": "",
					"type": "address"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "getListedNFTs",
			"outputs": [
				{
					"components": [
						{
							"internalType": "uint256",
							"name": "tokenId",
							"type": "uint256"
						},
						{
							"internalType": "address payable",
							"name": "owner",
							"type": "address"
						},
						{
							"internalType": "uint256",
							"name": "price",
							"type": "uint256"
						},
						{
							"internalType": "bool",
							"name": "isListed",
							"type": "bool"
						},
						{
							"internalType": "string",
							"name": "tokenURI",
							"type": "string"
						}
					],
					"internalType": "struct NFTMarketplace.NFTListing[]",
					"name": "",
					"type": "tuple[]"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "getListingDetails",
			"outputs": [
				{
					"components": [
						{
							"internalType": "uint256",
							"name": "tokenId",
							"type": "uint256"
						},
						{
							"internalType": "address payable",
							"name": "owner",
							"type": "address"
						},
						{
							"internalType": "uint256",
							"name": "price",
							"type": "uint256"
						},
						{
							"internalType": "bool",
							"name": "isListed",
							"type": "bool"
						},
						{
							"internalType": "string",
							"name": "tokenURI",
							"type": "string"
						}
					],
					"internalType": "struct NFTMarketplace.NFTListing",
					"name": "",
					"type": "tuple"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "getMyNFTs",
			"outputs": [
				{
					"components": [
						{
							"internalType": "uint256",
							"name": "tokenId",
							"type": "uint256"
						},
						{
							"internalType": "address payable",
							"name": "owner",
							"type": "address"
						},
						{
							"internalType": "uint256",
							"name": "price",
							"type": "uint256"
						},
						{
							"internalType": "bool",
							"name": "isListed",
							"type": "bool"
						},
						{
							"internalType": "string",
							"name": "tokenURI",
							"type": "string"
						}
					],
					"internalType": "struct NFTMarketplace.NFTListing[]",
					"name": "",
					"type": "tuple[]"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "owner",
					"type": "address"
				}
			],
			"name": "getTokensByOwner",
			"outputs": [
				{
					"internalType": "uint256[]",
					"name": "",
					"type": "uint256[]"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "owner",
					"type": "address"
				},
				{
					"internalType": "address",
					"name": "operator",
					"type": "address"
				}
			],
			"name": "isApprovedForAll",
			"outputs": [
				{
					"internalType": "bool",
					"name": "",
					"type": "bool"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"internalType": "uint256",
					"name": "price",
					"type": "uint256"
				}
			],
			"name": "listNFT",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"name": "listedTokens",
			"outputs": [
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"name": "listings",
			"outputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"internalType": "address payable",
					"name": "owner",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "price",
					"type": "uint256"
				},
				{
					"internalType": "bool",
					"name": "isListed",
					"type": "bool"
				},
				{
					"internalType": "string",
					"name": "tokenURI",
					"type": "string"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "to",
					"type": "address"
				},
				{
					"internalType": "string",
					"name": "uri",
					"type": "string"
				}
			],
			"name": "mint",
			"outputs": [
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "name",
			"outputs": [
				{
					"internalType": "string",
					"name": "",
					"type": "string"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "owner",
			"outputs": [
				{
					"internalType": "address",
					"name": "",
					"type": "address"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "ownerOf",
			"outputs": [
				{
					"internalType": "address",
					"name": "",
					"type": "address"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"name": "ownerTokens",
			"outputs": [
				{
					"internalType": "uint256",
					"name": "",
					"type": "uint256"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "renounceOwnership",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "from",
					"type": "address"
				},
				{
					"internalType": "address",
					"name": "to",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "safeTransferFrom",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "from",
					"type": "address"
				},
				{
					"internalType": "address",
					"name": "to",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				},
				{
					"internalType": "bytes",
					"name": "data",
					"type": "bytes"
				}
			],
			"name": "safeTransferFrom",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "operator",
					"type": "address"
				},
				{
					"internalType": "bool",
					"name": "approved",
					"type": "bool"
				}
			],
			"name": "setApprovalForAll",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "bytes4",
					"name": "interfaceId",
					"type": "bytes4"
				}
			],
			"name": "supportsInterface",
			"outputs": [
				{
					"internalType": "bool",
					"name": "",
					"type": "bool"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "symbol",
			"outputs": [
				{
					"internalType": "string",
					"name": "",
					"type": "string"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "tokenURI",
			"outputs": [
				{
					"internalType": "string",
					"name": "",
					"type": "string"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "from",
					"type": "address"
				},
				{
					"internalType": "address",
					"name": "to",
					"type": "address"
				},
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "transferFrom",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "newOwner",
					"type": "address"
				}
			],
			"name": "transferOwnership",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "uint256",
					"name": "tokenId",
					"type": "uint256"
				}
			],
			"name": "unlistNFT",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [],
			"name": "withdrawBalance",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		}
	];


const CONTRACT_ADDRESS = "0xf1813062e4cf740b3d4f7596b58ab05e21905c18"; 
const NFTMarketplace = () => {
  const [currentPage, setCurrentPage] = useState('marketplace');
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [loading, setLoading] = useState(false);
  const nameRef = useRef();
  const descRef = useRef();

  const [marketplaceNFTs, setMarketplaceNFTs] = useState([]);
  const [myNFTs, setMyNFTs] = useState([]);
  
  const [nftPrice, setNftPrice] = useState('');

  
  const connectWallet = async () => {
	try {
	  if (typeof window.ethereum !== 'undefined') {
		const web3Provider = new ethers.BrowserProvider(window.ethereum);
		const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
		const web3Signer = await web3Provider.getSigner();
		const nftContract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, web3Signer);
		const network = await web3Provider.getNetwork();
    	console.log("Connected network:", network);

		setProvider(web3Provider);
		setSigner(web3Signer);
		setContract(nftContract);
		setAccount(accounts[0]);
		
		console.log('Connected to wallet:', accounts[0]);
	  } else {
		alert('Please install MetaMask!');
	  }
	} catch (error) {
	  console.error('Error connecting wallet:', error);
	}
  };

  
  const uploadToPinata = async (file) => {
	const formData = new FormData();
	formData.append('file', file);
	
	const pinataApiKey = "09bc97269560603c744a";
	const pinataSecretKey = "fd5f44565f28edc6b1c9211e7b542dfc4d780d0a01e22cf83213f7b8131e7186";
	
	try {
	  const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
		method: 'POST',
		headers: {
		  'pinata_api_key': pinataApiKey,
		  'pinata_secret_api_key': pinataSecretKey,
		},
		body: formData
	  });
	  
	  const data = await response.json();
	  return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
	} catch (error) {
	  console.error('Error uploading to Pinata:', error);
	  throw error;
	}
  };

  
  const uploadMetadataToPinata = async (metadata) => {
	const pinataApiKey = "09bc97269560603c744a";
	const pinataSecretKey = "fd5f44565f28edc6b1c9211e7b542dfc4d780d0a01e22cf83213f7b8131e7186";
	
	try {
	  const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
		method: 'POST',
		headers: {
		  'Content-Type': 'application/json',
		  'pinata_api_key': pinataApiKey,
		  'pinata_secret_api_key': pinataSecretKey,
		},
		body: JSON.stringify(metadata)
	  });
	  
	  const data = await response.json();
	  return `https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`;
	} catch (error) {
	  console.error('Error uploading metadata to Pinata:', error);
	  throw error;
	}
  };

  const listNFT = async (tokenId, price) => {
	if (!contract) return;
	
	setLoading(true);
	try {
	  const priceInWei = ethers.parseEther(price.toString());
	  
	  const approveTx = await contract.setApprovalForAll(CONTRACT_ADDRESS, true);
	  await approveTx.wait();
	  
	  const tx = await contract.listNFT(tokenId, priceInWei);
	  await tx.wait();
	  
	  alert('NFT listed successfully!');
	  loadMyNFTs();
	} catch (error) {
	  console.error('Error listing NFT:', error);
	  alert('Error listing NFT');
	}
	setLoading(false);
  };

  
const buyNFT = async (tokenId, price) => {
  if (!contract) return;
  
  setLoading(true);
  try {
    const priceInWei = ethers.parseEther(price.toString());
    
    const tx = await contract.buyNFT(tokenId, { value: priceInWei });
    await tx.wait();
    
    alert('NFT purchased successfully!');
    loadMarketplaceNFTs();
    loadMyNFTs();
  } catch (error) {
    console.error('Error buying NFT:', error);
    alert('Error buying NFT');
  }
  setLoading(false);
};
  const loadMarketplaceNFTs = async () => {
	if (!contract) return;
	
	try {
	  const nfts = await contract.getListedNFTs();
	  const formattedNFTs = await Promise.all(
		nfts.map(async (nft) => {
		  try {
			const response = await fetch(nft.tokenURI);
			const metadata = await response.json();
			return {
			  tokenId: nft.tokenId.toString(),
			  owner: nft.owner,
			  price: ethers.formatEther(nft.price),
			  isListed: nft.isListed,
			  ...metadata
			};
		  } catch (error) {
			return {
			  tokenId: nft.tokenId.toString(),
			  owner: nft.owner,
			  price: ethers.formatEther(nft.price),
			  isListed: nft.isListed,
			  name: 'Unknown',
			  description: 'Metadata unavailable',
			  image: ''
			};
		  }
		})
	  );
	  setMarketplaceNFTs(formattedNFTs.filter(nft => nft.isListed));
	} catch (error) {
	  console.error('Error loading marketplace NFTs:', error);
	}
  };

  
  const loadMyNFTs = async () => {
	if (!contract) return;
	
	try {
	  const nfts = await contract.getMyNFTs();
	  const formattedNFTs = await Promise.all(
		nfts.map(async (nft) => {
		  try {
			const response = await fetch(nft.tokenURI);
			const metadata = await response.json();
			return {
			  tokenId: nft.tokenId.toString(),
			  owner: nft.owner,
			  price: ethers.formatEther(nft.price),
			  isListed: nft.isListed,
			  ...metadata
			};
		  } catch (error) {
			return {
			  tokenId: nft.tokenId.toString(),
			  owner: nft.owner,
			  price: ethers.formatEther(nft.price),
			  isListed: nft.isListed,
			  name: 'Unknown',
			  description: 'Metadata unavailable',
			  image: ''
			};
		  }
		})
	  );
	  setMyNFTs(formattedNFTs);
	} catch (error) {
	  console.error('Error loading my NFTs:', error);
	}
  };

  
  useEffect(() => {
	if (contract) {
	  loadMarketplaceNFTs();
	  loadMyNFTs();
	}
  }, [contract]);

  
const Navigation = () => (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 shadow-2xl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-xl">
              <Activity size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              NFT Marketplace
            </h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage('marketplace')}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
                currentPage === 'marketplace' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <ShoppingCart size={18} />
              <span>Marketplace</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('create')}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
                currentPage === 'create' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <Plus size={18} />
              <span>Create</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('profile')}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
                currentPage === 'profile' 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <User size={18} />
              <span>Profile</span>
            </button>
            
            {!account ? (
              <button
                onClick={connectWallet}
                className="ml-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg shadow-green-500/25"
              >
                <Wallet size={18} />
                <span>Connect Wallet</span>
              </button>
            ) : (
              <div className="ml-4 px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl text-sm font-mono text-white shadow-lg">
                {account.slice(0, 6)}...{account.slice(-4)}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
 
const NFTCard = ({ nft, showBuyButton = false, showListButton = false, onBuy, onList }) => (
    <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all duration-300 group hover:transform hover:scale-105">
      <div className="relative h-64 bg-gradient-to-br from-gray-700 to-gray-800 overflow-hidden">
        {nft.image ? (
          <img src={nft.image} alt={nft.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-4 rounded-full">
              <Eye size={48} className="text-gray-400" />
            </div>
          </div>
        )}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg">
          <span className="text-xs text-white font-medium">#{nft.tokenId}</span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-white truncate flex-1">{nft.name}</h3>
          <Star size={16} className="text-gray-400 hover:text-yellow-400 cursor-pointer ml-2 flex-shrink-0" />
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{nft.description}</p>
        
        {nft.price && parseFloat(nft.price) > 0 && (
          <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Current Price</span>
              <TrendingUp size={14} className="text-green-400" />
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {nft.price} ETH
            </p>
          </div>
        )}
        
        <div className="space-y-3">
          {showBuyButton && (
            <button
              onClick={() => onBuy(nft.tokenId, parseFloat(nft.price))}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-green-500/25"
            >
              {loading ? 'Processing...' : 'Buy Now'}
            </button>
          )}
          
          {showListButton && !nft.isListed && (
            <button
              onClick={() => {
                const price = prompt('Enter price in ETH:');
                if (price && parseFloat(price) > 0) {
                  onList(nft.tokenId, price);
                }
              }}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white px-4 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-purple-500/25"
            >
              {loading ? 'Processing...' : 'List for Sale'}
            </button>
          )}
          
          {nft.isListed && (
            <div className="w-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-3 rounded-xl text-center font-medium">
              Listed for {nft.price} ETH
            </div>
          )}
        </div>
      </div>
    </div>
  );

  
const MarketplacePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2 flex items-center">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-xl mr-4">
                <Grid size={32} className="text-white" />
              </div>
              Discover NFTs
            </h2>
            <p className="text-gray-400">Explore unique digital assets from creators worldwide</p>
          </div>
          
          <button
            onClick={loadMarketplaceNFTs}
            className="bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 border border-gray-600 shadow-lg"
            disabled={!account}
          >
            <RotateCcw size={18} />
            <span>Refresh</span>
          </button>
        </div>
        
        {!account && (
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 text-yellow-400 px-6 py-4 rounded-xl mb-8 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <Wallet size={20} />
              <span>Please connect your wallet to view and purchase NFTs.</span>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {marketplaceNFTs.map((nft) => (
            <NFTCard
              key={nft.tokenId}
              nft={nft}
              showBuyButton={account && nft.owner.toLowerCase() !== account?.toLowerCase()}
              onBuy={buyNFT}
            />
          ))}
        </div>
        
        {marketplaceNFTs.length === 0 && account && (
          <div className="text-center py-20">
            <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-8 rounded-full w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              <ShoppingCart size={48} className="text-gray-400" />
            </div>
            <p className="text-gray-400 text-xl mb-4">No NFTs available in the marketplace</p>
            <p className="text-gray-500">Check back later for new listings</p>
          </div>
        )}
      </div>
    </div>
  );

const CreatePage = ({ loading, account, contract }) => {
  const [nftName, setNftName] = useState("");
  const [nftDescription, setNftDescription] = useState("");
  const [nftImage, setNftImage] = useState(null);
   const mintNFT = async () => {
	if (!contract || !nftImage || !nftName || !nftDescription) {
	  alert('Please fill all fields and connect wallet');
	  return;
	}

	setLoading(true);
	try {
	  // Upload image to Pinata
	  const imageUrl = await uploadToPinata(nftImage);
	  
	  // Create metadata
	  const metadata = {
		name: nftName,
		description: nftDescription,
		image: imageUrl
	  };
	  
	  // Upload metadata to Pinata
	  const tokenURI = await uploadMetadataToPinata(metadata);
	  
	  // Mint NFT
	  const tx = await contract.mint(account, tokenURI);
	  await tx.wait();
	  
	  alert('NFT minted successfully!');
	  setNftName('');
	  setNftDescription('');
	  setNftImage(null);
	  setNftPrice('');
	  
	} catch (error) {
	  console.error('Error minting NFT:', error);
	  alert('Error minting NFT');
	}
	setLoading(false);
  };

  return(
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-white mb-2 flex items-center">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-xl mr-4">
              <Plus size={32} className="text-white" />
            </div>
            Create NFT
          </h2>
          <p className="text-gray-400">Mint your unique digital asset on the blockchain</p>
        </div>
        
        {!account && (
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 text-yellow-400 px-6 py-4 rounded-xl mb-8 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <Wallet size={20} />
              <span>Please connect your wallet to create NFTs.</span>
            </div>
          </div>
        )}
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700">
            <div className="space-y-6">
              <div>
                <label className="block text-white text-sm font-medium mb-3">NFT Name</label>
                <input
                  type="text"
                  value={nftName}
                  onChange={(e) => setNftName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                  placeholder="Enter a unique name for your NFT"
                />
              </div>
              
              <div>
                <label className="block text-white text-sm font-medium mb-3">Description</label>
                <textarea
                  value={nftDescription}
                  onChange={(e) => setNftDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none"
                  rows="4"
                  placeholder="Describe your NFT and what makes it special"
                />
              </div>
              
              <div>
                <label className="block text-white text-sm font-medium mb-3">Upload Image</label>
                <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-purple-500 transition-colors duration-200">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNftImage(e.target.files[0])}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    {nftImage ? (
                      <div className="space-y-4">
                        <img
                          src={URL.createObjectURL(nftImage)}
                          alt="Preview"
                          className="w-48 h-48 object-cover rounded-xl mx-auto shadow-lg"
                        />
                        <p className="text-green-400 font-medium">Image uploaded successfully</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
                          <Upload size={32} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">Click to upload image</p>
                          <p className="text-gray-400 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>
            
            <button
              onClick={mintNFT}
              disabled={loading || !account || !nftName || !nftDescription || !nftImage}
              className="w-full mt-8 bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white px-6 py-4 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 shadow-lg hover:shadow-purple-500/25"
            >
              <Upload size={20} />
              <span>{loading ? 'Minting NFT...' : 'Mint NFT'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
  
const ProfilePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2 flex items-center">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-xl mr-4">
                <User size={32} className="text-white" />
              </div>
              My Collection
            </h2>
            <p className="text-gray-400">Manage your digital assets and listings</p>
          </div>
          
          <button
            onClick={loadMyNFTs}
            className="bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 border border-gray-600 shadow-lg"
            disabled={!account}
          >
            <RotateCcw size={18} />
            <span>Refresh</span>
          </button>
        </div>
        
        {!account && (
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 text-yellow-400 px-6 py-4 rounded-xl mb-8 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <Wallet size={20} />
              <span>Please connect your wallet to view your NFTs.</span>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {myNFTs.map((nft) => (
            <NFTCard
              key={nft.tokenId}
              nft={nft}
              showListButton={true}
              onList={listNFT}
            />
          ))}
        </div>
        
        {myNFTs.length === 0 && account && (
          <div className="text-center py-20">
            <div className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-8 rounded-full w-32 h-32 mx-auto mb-6 flex items-center justify-center">
              <User size={48} className="text-gray-400" />
            </div>
            <p className="text-gray-400 text-xl mb-4">You don't own any NFTs yet</p>
            <p className="text-gray-500 mb-6">Start building your collection by creating or purchasing NFTs</p>
            <button
              onClick={() => setCurrentPage('create')}
              className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-purple-500/25"
            >
              Create Your First NFT
            </button>
          </div>
        )}
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navigation />
      
      {loading && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 shadow-2xl">
            <div className="flex flex-col items-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500/30 border-t-purple-500"></div>
              <p className="text-white font-medium">Processing transaction...</p>
              <p className="text-gray-400 text-sm">Please confirm in your wallet</p>
            </div>
          </div>
        </div>
      )}
      
      {currentPage === 'marketplace' && <MarketplacePage />}
      {currentPage === 'create' && 
	  <CreatePage 
  loading={loading}
  account={account}
  contract={contract}
/>

	  }
      {currentPage === 'profile' && <ProfilePage />}
    </div>
  );
};

export default NFTMarketplace;