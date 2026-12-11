import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appendToSheet, type SheetStatus } from "@/lib/sheet-webhook";

// Lead-magnet PDFs, embedded as base64 so they travel with the serverless
// function and can be attached to fulfillment emails directly.
const GUIDE_B64 = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNSAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYS1Cb2xkIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMiAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjQgMCBvYmoKPDwKL0NvbnRlbnRzIDExIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDEwIDAgUiAvUmVzb3VyY2VzIDw8Ci9FeHRHU3RhdGUgPDwKL2dSTHMwIDw8Ci9jYSAuMjUKPj4gL2dSTHMxIDw8Ci9jYSAxCj4+Cj4+IC9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLU9ibGlxdWUgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YzIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNiAwIG9iago8PAovQ29udGVudHMgMTIgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMTAgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0NvbnRlbnRzIDEzIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDEwIDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago4IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgMTAgMCBSIC9UeXBlIC9DYXRhbG9nCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9BdXRob3IgKE5leGFXb3JrcykgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTAwMzE1NDgyNCswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTAwMzE1NDgyNCswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoQ3VzdG9tZXIgU2lnbmFsIEludGVsbGlnZW5jZSBBcmNoaXRlY3R1cmUgR3VpZGUpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKMTAgMCBvYmoKPDwKL0NvdW50IDMgL0tpZHMgWyA0IDAgUiA2IDAgUiA3IDAgUiBdIC9UeXBlIC9QYWdlcwo+PgplbmRvYmoKMTEgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNjY5Cj4+CnN0cmVhbQpHYXRuI2dNV0tHJjtLWkouSFdDRlU8VDg/UVlEWyplPlFBVlYiUFNfMjBOaSZMO2U8K3A3OS9cWTNKRTNWJFtPVV5zIl9ucnNwKGQqZGZxSyVEX2lCL2pGPTUhZkBrNzcyNk5HRSlWaSc2Q0csUUhfPSZZXytoWFlpPiRHbE0qbmxKUkw2KSkzNXFrPGhFX3JjRyJzSF8zQEI+TFRwN2pmJzk1W3JlLVVEZXAmL2A6OmFabTRPZDkxUy0hNzdEWXI/PiswbyREWkwsSD9DZTc1ZSozImorSmpgW15bO0EiYGY9SnRnOEwxS1M/cVElc1spMCklUU51OTdCb1xSR2U4UiJKPDUhLzhSODRFNUhOTTNXR1otYCNfJ3VBRS8kZkg6MjAvKVJAbj1AIV9CP2Q0VS9LJi1OPV1ARWlxSTFxQ0o8LkYrOmMuQUIhTSIna09XQUg4cCNhPEZwTV1lNS1MW1cmJCxxMmBhO2w+SjptSm4vODBOMVZuJDdOJkU0Ji88SVk7aWpYQWcoPGAuMEglIU50JVJEayMraUE1VUJmb20tXjwpcDZCXUkqSjciaSxlOCZDOjEhLVhNVVFWRzFCVWE3M0FPWWgxW2VwX3BJb0trIS80bWoqRUcuIiZgWTlcQyFDNmFncyFxQXVkbUtnblZFQE9NWW4ncGNGUyouRzJINmU4Q3FKWUlmJTErKTI0UkVjaENvUzNoSnU8UTtDWixHW1ZtIkVpcDpmIVByTFtIaF9jPGlYPFYlcGJQaEg6aVUhJmhJTUw2PFd1S1J0Yy5HSDMvTEMpc0dJVjguXjYqbUtrY3AvRXVLLD4iNSY7QltgL1dRMj1HV0AuTl0uQHNCT2BENzwxUWBMWyRdXio+b0IhIVhXJSw2fj5lbmRzdHJlYW0KZW5kb2JqCjEyIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDE5MTUKPj4Kc3RyZWFtCkdiISNbPychXSEnUmZHUlw4UnBENXRWYlxALnA7WkZTZEJPPDRhMFhVVE9CJSZqcztrMlJPUFJzKmcjPV9EJVBGMk8vTmNPP2Iocm4rQV44U3BNKyEjYlNYKi9vJSxdM0JfXjA7azIzXjhiImJZZSwwYCYyMVAwN1REN3BCLGBBczIxNWRTJTgjKDxsOlR0SkBVTU1dVi09X3E9RkhYbEdEYGwzNDtfa0MkZkpQaHM4bmhWQDYiWHRtYCguPV5jYkhcZ0Q6WSI6LSE8dE1JczptMWpFT1EjNk0jXEByaT1CKllQKiUoOTlwUTxhaUFbW0dkQmFpblJzZyQrVUElMmNNWyw6Rzk+bi9LajU2XzE3cTVZUCpvQ0EyRl0+RllKMUdDOERuO0Y0VW1wQWojR0A1OHNAQDZFUlUkVGpbJVxsVnVuMyc+ODIqIkdXOlJNcSlGOnBiRG4zWFs8NlNWPmdYIWoyY1QhZV9qJylGOSErW0dQMWpxKylYRExpTkAhYC5FNWQjcDdZTEYuaVApQDs5c24kKVpHYC9uSmZFWDtqPFJdS1lZYz5JJiFDY2YpZjZRVDs2Nz03ViJAIT9ITltCLChRT2dhXkUiJShYI0U/cWcvWFNiPldNWjkjayNSU2BqLT5XO0paaSRdLSVuX2FdOW91N1FvWydBZ19PXSFhOi0+JV8/UiYqZEcmJFYzaEJOTChmYjRbXlNHIV9aTlMuRVJiaUszRiIiaSdoNnNPNS8kbDUqS0pYQ28iIV1nKyZLZUxsamEnLUBLX1o8L1ZKaXBnNj1xK20hcnQhLyhSZz8zJU9OY1dSQkJzZmJCSD1rI2dRVz9XRVAkaE41WmNAJkBDaC9TYFkwYVpBQzwuTTFoOU1ZaXE0O29aPCVtKGlbLzdzKiJEZy9VSkpOKVJdYEY7PCl0RU9xU3BnREguYS8iRzYhXCM0RD1CPFRiZElNXjVsN1s4YjAqTkJxQzo1PlZNYU9BUCZhYkUjXl1lbTxMWVpBN1Q5TV9PbFpaW2xVNzNzJm0lYGM4WVYvP101W1JZRTI4MHBvKTtvcUI1RlZRYkBITTQiZV0xYF1EUkMvSSQ2LDdATF4+T0UrLV4sWD1PIUstSTR0Y2opQj08MFFHalZRN1hsUjEhciE0MmJcUXJ0MjcsJCNCQW9ZMClpOlcoMS50PkMlMiomUj0vV0E9QVhUJDpAYW1DISpPJW9PSVRoVjFJSzQ/WEZySS0waExkJUpqTEtfZko3LjdPYWNqSUxNWW9pM1dlNTFLJC5jbWpsSDM4U0xKRms3VG5TRUEkSVphZHRYWGslYEpqWjpmWy1FY0EoOCRTY2ZCPSwuQ2o0S3I1UW9HI2I2cm02ZCdYM18+c2Arcm0qSnVAb243J0lgTSFYPy4rIzhNZSxoaG0wZEt0WyxyR0tvZi5UMCZwRzFkbiJmRmxYcD1IQlVDTDFgPlEldUNUTSJEWV40Vj8oKyZCKTY0Z1lPS1hQQjQhbiMqclNLS0FwIW45LjxuSCgmW3JTVXBLdTg3KG0+OHAmSShTPiFRZEhSOD82VztBcChuXz9kallBOVEiUTBDVyJnMEpCTjIuc21vK2tCJ3FxMHU+KlRfQiQxZWdCaHQiIS03Tk1gJW8lQVYqQildTF0iSHEvUi5JL1FFPG5EYz4lMVxEM0s+JyIvJWI/KEsnNFEuJFFJUGYxMFBGU11gXnBccG1tJzpqYzhIK0hDYC1hYStFKVVgW0dqUF0yaFFpNkRqLFxMM0kiO0czXTRacC4sajs+ZkEnbjZyQVAvWlZCcig0PkFFQmMrRXNXK3NTZiI1Ly5GXzBHZF1mSXNVPGRxaltsJiMwMFlNcy1eYCJmWW4xNEQxNzFuKHBBZ2QiNT44Lm8lP2o1ZExuJkpiPF1jLGdYYW81Q19rUS1mT1BdJ2B0dSVAck5gNXMsUykrblMnWTltUUNMSyhxIS5aVCFvOkRtVVc2KmdUJ2ptYW5Jc1UkXTEhWGQ1OFxII19kITYlYFwraVU+NT1KLFxTUTEnY2Mrai1QL15UQz4vIjk9PyhXKUptV2tXVkppRlIqOWhjUDIrRSNUN00iXiRpSSdBaXIlcXRxMm0pYlI6YUEya04rXD9IJl11VXRvcUAic25PTidWX0FHQl5XWVhfbl50TylKXiUrLUNPLmwqZ2VZIl8wJV1SZmMpVHJXSGA3LypESVErTT8/PiIoPW8sLVpUW2lpbD5MMDQvJUpHbmBxIWQvU0MrX0wxIy9cRyglMChiSjFTVyxaUUstLm9IaHExYmghYDQiKGhabzY3cjo5c1tbXSxaNUBUSzU+TC9SP15VT0BzbVA5aGByXThJOEVyRUg0a241YSdzNEJoajBrVWQrYFc9S141cGhbaCI6PjF1YS0hbVBDZzEhYVdIVDcsVkFpJCJVZCJvamRTVCZOK2QhVlQuaHQ/SGE0LGZQJGoxS19sXFtMQUVXS05bVEhjbidRaidQQ0pSJ0R1QD9HPUlYSChWM3BIMyJTPG1qUF0kXyFTK0xxV1xMXWo/SCpQcCJdfj5lbmRzdHJlYW0KZW5kb2JqCjEzIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDY2MQo+PgpzdHJlYW0KR2IhJEM/WjJEZidaSnUsLkYpRV1WJWlObl1oRnAmNSMlPE4sNSVjYyVRTTk0ZlU2VEZuYTFOcDtPVmQiUUckOmFcOkRFMUV0NW88S0pfPidYRiZsSEtyXHRuKDg0b2Esc2QuSi8mInQhNUFAQF5aWToxY0FRMUcnOEomMGE6WyhUQiVeTkdpVScqYXRWYnVcLy8kbEkxZmopbihDXi5rV3E/XiVwTjV1WUoycllYZ2RxM0I4KyhbR0g/MS5aJmknY0Q4NmhMUTNIYHVKYTFuTSdiZDg8UDNCPmM7Mj4jJ1NTWjo/I0ZUODVlJzBVPz9OVUdPRiFLTy1mdWBUIUtOcTFMJE0/UVY/dVlhSClTWiYrVD1ZM3QhVU4+PDtYVSQnXS1LM0ojXzBYXXRJMmgkLV9sbnIhPXBfSV5kI09yb1VUa1hUaWx1cSlCRHQ0bDhYRV5McENvYD5vSlNQRlppJnVLSl5DQU5aUFNOUSc7byQ4VSNcaj45JnNwPWUyI0JjYmJZazFaOThPMT1FOWsjUmZMc2gqQj0odHVUc09wIklBPD1rWzYkYE1GUDclNiJWVydka087OSJXQDNeJEZmYm8xbjZPYSJEQUQmKzpfKG9LOFpmT0dfTko6al9KKis8aU8oTV86Iy9HLD5yTlQkaG9TYzVURzlwWikhSlkiX11BZEhCUCchVE5ePVJsOEE/MzE1al0yPVgwJCckTElhUFViKVBET2BDZEw4MiVbRTxCazduN2cnRnJPLDxHV0NOK2E9S2VvV3I/PGVIWjA9QS8jLiMuVyclVyc0YlkzcHRTUW9cUlcnKGtbO2NTWDAqTy1fN3Bob15hMF1lXj1BbWNmPEZwMU9nUFIoVl11YGpEV05+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDE0CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTEyIDAwMDAwIG4gCjAwMDAwMDAyMTkgMDAwMDAgbiAKMDAwMDAwMDMzMSAwMDAwMCBuIAowMDAwMDAwNTkzIDAwMDAwIG4gCjAwMDAwMDA3MDggMDAwMDAgbiAKMDAwMDAwMDkxMyAwMDAwMCBuIAowMDAwMDAxMTE4IDAwMDAwIG4gCjAwMDAwMDExODcgMDAwMDAgbiAKMDAwMDAwMTQ5NyAwMDAwMCBuIAowMDAwMDAxNTY5IDAwMDAwIG4gCjAwMDAwMDIzMjkgMDAwMDAgbiAKMDAwMDAwNDMzNiAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzw4ZjA5OTE3ZWUwNDU3NWViNmIxZGJhZjNjZjg4NTQzZD48OGYwOTkxN2VlMDQ1NzVlYjZiMWRiYWYzY2Y4ODU0M2Q+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDkgMCBSCi9Sb290IDggMCBSCi9TaXplIDE0Cj4+CnN0YXJ0eHJlZgo1MDg4CiUlRU9GCg==";
const GUIDE_FILENAME = "customer-signal-intelligence-architecture-guide.pdf";
const BRIEF_B64 = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNSAwIFIgL0Y0IDYgMCBSCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMSAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EtQm9sZCAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjIgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iago0IDAgb2JqCjw8Ci9Db250ZW50cyAxMSAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAxMCAwIFIgL1Jlc291cmNlcyA8PAovRXh0R1N0YXRlIDw8Ci9nUkxzMCA8PAovY2EgLjI1Cj4+IC9nUkxzMSA8PAovY2EgMQo+Pgo+PiAvRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNSAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYS1PYmxpcXVlIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMyAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0Jhc2VGb250IC9TeW1ib2wgL05hbWUgL0Y0IC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNyAwIG9iago8PAovQ29udGVudHMgMTIgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMTAgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjggMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25lIC9QYWdlcyAxMCAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0F1dGhvciAoTmV4YVdvcmtzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMDAzMTU0ODI0KzAwJzAwJykgL0NyZWF0b3IgKFwodW5zcGVjaWZpZWRcKSkgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMDAzMTU0ODI0KzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKFwodW5zcGVjaWZpZWRcKSkgL1RpdGxlIChTYW1wbGUgQWNjb3VudCBNZWV0aW5nIEJyaWVmKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjEwIDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgNCAwIFIgNyAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjExIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDY2MAo+PgpzdHJlYW0KR2F0bTc5NWk5RSZBSVY6UXQqK3FtQ2pbXzwhbE1sISZaS3EhdUwhOFMuSz4oZzVhVlxIWS9oZTYlbDc7NkMsOjg9PlNpRV4/KjAiaVZnQWoiNUlGK3JMTyotT05pPixXWltlSDMkWEs7MTFjbUk1YWg3clJyaUUoJ2Y3NG5JQ28zQSRFRlVxYE1tcTg1bmRYVDhMViMtLVwrZ19Qcz1eTk5fM200KXU/X1xsKGhsZVtObEoxL1tcblhZVywsdDJjdVxlJU1daDgxVU9GOkEkXjUpTTthNTEjSFhVcyY7XklpZSwhJDJBRW9gXkQ5dSlzaTM7WlAxSjFMLl1uS21YW1hyOGxHSlk6SyJaX19hOGQiTmpkKC1gPlRKYUNgNDttWG84V1NOSEczYTgoUkMmVjVVV2JjV1JuYT8+WW5dWEFMS21Ca2VzSGFFU0Y4N3Imb21HVXIsJFFVSDI6cVJoaEE9UzQuMUphQV5hTSJxZlZmSFpDZDRhVlVYRFtvK3JIP1RmbDtwIXRYaXVVdTY+dVVGXFZTaWY2RiY4am5wLU05UFBgVkAjIixNTCQ1UmY8TS9yUGFWT1FyQHJ0QyksJUpSUT05YidhQlZbLlpvXk9CQUEvK1twOW1vOzRYVE0oPjFsJXNoRlgtPiJtYEdeKE82NkdscD1mU2NdSVZHX2lNXz1XaylORTpiPmBMRylIcCo9RFhJT0tzck9kPyFeZVdSOW50RSFRKjs0TzZzNjVjbjxNLz0iV0tYcV9tMy8kNGtNNkFgc28nSlUoMXQmWXVEXCg3c2kvMVE2IlpdTkVTNVs5SCtrMHBuTGpCcFY/U14vKlZCb2JhOms/LztTY2c0YSMrI1A5IztuZEJyMSk5V34+ZW5kc3RyZWFtCmVuZG9iagoxMiAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxODg0Cj4+CnN0cmVhbQpHYiEjXD8jU0lVJ1JlPDJcRUchJiU/O28xWj4/cEVCb3MvT1ArbWxKJ2M/ZWE4MmxdSD1rJCFhWTRvMFheM2BISSxBRkheSjJbbStAYFhrVkYzY2ovXVguWzI/R2NcO1FONDVQbkReUE0mXSI7WzctJGNqXlAlT0BhV0wtZnJPcTdETWojN3EmNFc2RWBmaSw/OFJIaTdHV0g5WG5EXEMsLGxCOVhmVW1jQDpNPF80Umpgc2NkUz50WDM8R2Yyb0UwUS1UOU5ZIXBgLjNjVzlKP0lRWDVTYW5LWjhtXyMsUyJuVl9oX1osQXFoQUoxJWVSUDNwMTlSSSRIPzVTV3IiP2JSLUgzP2g/NkZfPW5RTTZgNF5XdHVua09cR18/LDVoKWxKcHQwVGFFK2hDSzU7PWplJXByNmhDcV1FVGctO2R1YSleSHBdJCIyXDlCVS1XP1guajB0Kl4tVSpnZSVIO1ZqMy9BR2xraCVzbTtxOURNPlRwT2VTXG81S2lwRzIzaiE2Zz1uRWk+SV9QP1NxblxSaFE4XEFPakY8cDFCJk0rT04uLEVOWVhiSCpkVmJZUj0xLThdNF10YkNxO1U0J1FJZypPcyMlY1BJSVo2NGZBSGNXU0ZIc3NCczdyLztlT3FUOmZpMHIoVldtMDctMzdvWXF0XDAnSDlZKU1IRF8oNzE1NSU8LWFhdCcjdVI0Ozt1MnE4LltXQFtyLjFyZTw/KENTMkosaGdobDhSZjhjcmtJYEgpLCJqVCY1dSwoKihnK1QsUWI+MHMqS0dpJmNiMC9PbDBPQzxlNk8pL0NNXVUiaDY3WzgpRyg8QzU1WFFASShNaj1hNV1hJj5rTjM6bSNTaCprTjJnRENxOjpPNU8+NShAXVdhO0FXUDQnPlVYXWllLGMySzshbXFGUHNHRWEvWWloTiVXMCZeOT9gNjh1ZjJgU1Blaj5EW2BQbTZQWmsuJTNqIm9zT0Q2VTZdMHMsXyxGcmdlWT0rKkcsVjBfN2MibV4sSkAhbjQwSF85REc9MGl0P1U4PUhKYTBKWl4pJzJ1LCNjPG8sIT0rTFI+WFRvcnQ6KEU3WCx1XCJqTkBicktXJSguRCJbLEpNbDVbLFI7P1lEQT01SEdNR2RtMSM8Q3JjVG5La2hISTxCdENQITBtUCx1KVNCRUYhL1ZabV89YGZkMjJqYWZLN3JWMjcpJ1xgTCReRkE6MzVSJDQ6SCIwc0Q2ckY2YC1ia0hkYGxtKFMsOik3cT5gUidvIlY2NUI4KD5VJWQucHJTJyY4NmwuZm9qS3MuSTRWa1pkWz51WCJIYUFjZHFsPUtjbldsYiViY0VFMmkhUVtQWm1lZW41IU4sKFMqTEpfNzFnOWhNaTUsI15IYl40VW10ciVcWlQrZHNgZTZ1Um8oZmYoWDI3RCRfPCorRF0vKytWYnA7Kkc2RlxHdF5KcF5oYDBPR2B0c2FNblU3ajNgbi9kRmk5JkVjTz5RLShLZGQiay5rJEJISkFjNVxETFdTVm83Ni1uRyJSb0EsU2YnY10lNTwsND1NRWFiNUllYVdSUEtiI1w6RlUvck8kZVJuWz0/N2prazM0OHMyVUgsMk9fbSpsRzZqdT1wa0VPamF1VmpAWlIkPjBdPCNnPVtZJy0nalsyOmlpK1VyYTI1WS0hQTs9Z1ErYj0uSDQ6TkwlIjptRidkQG9fJV4sYzRLLUs7QSEzNzJFTjVvYmdIbkdyL0wwXyM1YS5HJmgsRzI+PThUNS04Q3EtZFI7ImojT2EpSFM1Zi5AVztvJ0dQKFFWOT9PNDc8P3BwZlFhc2QjMCV1KW9iaHVGOUA8czEwJGArOWpLbnFLIyVSWmYkS00vOl8+KXVUVGQrJ3VKNnQldTM5LmdmN0xbXyZoOFQ7ODVCb1ZtKS0qZFlfJl4nVz0tZmY1UWshQ1hBZm5JaiYidUNJcy5RSmdoYmtPKE1PN05fQVFoP1dFXzEmc1pvX21UcSpXUzlsWERbKHBJUFRxLlhRY20yWUNwZFFaU1BxW0dKKm4zdDNiUFA+ZGMtayJFdEZFcCcwUmNoLjhOV1U7Im5LPlUqcj0lWSVLOUhIcmhbUywhKyw0LWZSXExaLCEkYDomUyluMTQoPmlqYis6a3JtbCJ1PCYiW1E4LnU1T2xuKWxJXmlkTyM8IlhNVGVcVDgjTy5HSWZNXGJTXVBbRmcwLVhWP1Q9Y0NLIkkqUURqZ1RvTVQwQWhbXEkwVy0tISohZmNGdVVwSGslbyErO3E/XVxqZGdyQ1BPLEEuLkNIbz85NSZVRClSYDo0Oy1kO3I/b0RYR0AxYlFFWDVXVkYqXiQ3byNFanJtOl9XTC1EPisoP29BPFojImFAJVZeOWc0RkxSOlNLVjlVYXJEREZtaU1CJSY0LUgkbCxbO3IxO0gqLzA6XSVJVFpfPGppZy5SP3JmMXRtIz8uIz9aOCUmSj9mKFo7a1hGQkBUKDJARGJrLSw4O1tINHUicV40Uy9Ifj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMwowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDEyMiAwMDAwMCBuIAowMDAwMDAwMjI5IDAwMDAwIG4gCjAwMDAwMDAzNDEgMDAwMDAgbiAKMDAwMDAwMDYwMyAwMDAwMCBuIAowMDAwMDAwNzE4IDAwMDAwIG4gCjAwMDAwMDA3OTUgMDAwMDAgbiAKMDAwMDAwMTAwMCAwMDAwMCBuIAowMDAwMDAxMDY5IDAwMDAwIG4gCjAwMDAwMDEzNjAgMDAwMDAgbiAKMDAwMDAwMTQyNiAwMDAwMCBuIAowMDAwMDAyMTc3IDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDY5NmUwNTdkZjlhMjM4YjNkNzVlYzE4N2YzNWUyYTAwPjw2OTZlMDU3ZGY5YTIzOGIzZDc1ZWMxODdmMzVlMmEwMD5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gOSAwIFIKL1Jvb3QgOCAwIFIKL1NpemUgMTMKPj4Kc3RhcnR4cmVmCjQxNTMKJSVFT0YK";
const BRIEF_FILENAME = "sample-meeting-brief.pdf";

const ASSETS: Record<string, { filename: string; content: string; title: string; intro: string }> = {
  guide: {
    filename: GUIDE_FILENAME,
    content: GUIDE_B64,
    title: "Customer Signal Intelligence Architecture Guide",
    intro:
      "How churn, renewal, and expansion signals get from your scattered systems into actions your CS team takes every week — the four-layer architecture, design principles, and what good looks like.",
  },
  brief: {
    filename: BRIEF_FILENAME,
    content: BRIEF_B64,
    title: "Sample Account Meeting Brief",
    intro:
      "An illustrative, anonymized example of the weekly account brief: the signals behind the risk, the evidence for each one, and the CSM actions we'd recommend.",
  },
};

// Escape visitor input before it goes into an HTML email.
function esc(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const { name, email, source, asset, company, website, competitors, role, csmSeats, dataSources, referrer, submissionId, productEmails, page } = await req.json();
    // Idempotency key: retries of the same form attempt reuse it. Included in
    // the notification so the CRM poller can dedupe duplicate submissions.
    const sid = submissionId || `no-sid-${Date.now()}`;

    if (!name || !email) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const isSnapshot = source === "ai-visibility-snapshot";
    const isRiskSnapshot = source === "account-risk-snapshot";
    const isFreeMonth = source === "muster-free-month";
    const isSignalSeatTrial = isFreeMonth || source === "muster-trial" || source === "signal-seat-trial";

    // 0. Trial signups are also saved to the "Trial signups" tab of the Google Sheet, so a
    // lead survives even if email fails. The signup counts as received if the sheet or the
    // founder email lands.
    const signupPage = page === "/free-trial" || page === "/pricing" ? page : isFreeMonth ? "/free-trial" : "/pricing";
    let sheet: SheetStatus | "skipped" = "skipped";
    if (isSignalSeatTrial) {
      const tools = Array.isArray(dataSources) ? dataSources.map(String).join(", ") : "";
      sheet = await appendToSheet(
        {
          type: "trial",
          name: String(name).slice(0, 120),
          email: String(email).slice(0, 200),
          company: String(company || "").slice(0, 200),
          role: String(role || "").slice(0, 120),
          teamSize: String(csmSeats || "").slice(0, 40),
          tools: tools.slice(0, 300),
          productEmails: productEmails === true,
          page: signupPage,
          submissionId: String(sid).slice(0, 80),
        },
        "lead:sheet",
      );
    }
    const savedToSheet = sheet === "saved";

    // Try multiple common env variable names
    const smtpHost = process.env.SMTP_HOST || process.env.EMAIL_HOST || "smtp.gmail.com";
    const smtpPort = process.env.SMTP_PORT || process.env.EMAIL_PORT || "465";
    const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER || process.env.EMAIL || process.env.MAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS || process.env.EMAIL_PASSWORD || process.env.MAIL_PASS;

    if (!smtpUser || !smtpPass) {
      if (savedToSheet) {
        console.error(`[lead:capture] sid=${sid} source=${source} no SMTP credentials; saved to sheet only`);
        return NextResponse.json({ success: true, sheet });
      }
      // Fail loudly: silently "simulating success" would drop real leads.
      console.error("Lead API misconfigured: no SMTP credentials. Refusing to accept lead rather than silently dropping it.");
      return NextResponse.json({ error: "Lead capture temporarily unavailable. Please email hello@nexaworks.tech directly." }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: smtpPort === "465",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // 1. Notify the founder: the durable capture step (with the sheet, for trials). If it
    // fails and nothing reached the sheet, the request fails (the applicant retries with
    // the SAME submissionId, which the CRM poller dedupes), so a lead is never silently lost.
    try {
      await transporter.sendMail({
      from: `"NexaWorks Leads" <${smtpUser}>`,
      to: "sahil@nexaworks.tech", // send the notification here
      // BCC the founder's Gmail so the SDR poller can capture the lead into the
      // CRM automatically (Zoho Mail API scopes do not permit inbox reads).
      bcc: isRiskSnapshot || isSignalSeatTrial ? "sahilghewari6@gmail.com" : undefined,
      replyTo: email, // clicking reply will reply to the visitor
      subject: isFreeMonth
        ? `New Muster Free Month Signup: ${name}, ${company || "no company"} (${role || "no role"}, CS team ${csmSeats || "?"})`
        : isSignalSeatTrial
        ? `New Muster AI Trial Request: ${name}, ${company || "no company"} (${csmSeats || "?"} CSMs)`
        : isRiskSnapshot
          ? `New Account Risk Snapshot Request: ${name} — ${company || "no company"}`
          : isSnapshot
            ? `New Snapshot Lead: ${name} — ${company || "no company"}`
            : `New Lead: ${name}`,
      html: `
        <h2>New Lead Registration${isFreeMonth ? ` (Muster Free Month, ${signupPage})` : isSignalSeatTrial ? " (Muster AI Trial)" : isRiskSnapshot ? " (Account Risk Snapshot)" : isSnapshot ? " (AI Visibility Snapshot)" : ""}</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        ${company ? `<p><strong>Company:</strong> ${esc(company)}</p>` : ""}
        ${website ? `<p><strong>Website:</strong> ${esc(website)}</p>` : ""}
        ${competitors ? `<p><strong>Competitors:</strong> ${esc(competitors)}</p>` : ""}
        ${role ? `<p><strong>Role:</strong> ${esc(role)}</p>` : ""}
        ${csmSeats ? `<p><strong>${isFreeMonth ? "CS team size" : "CSM seats requested"}:</strong> ${esc(csmSeats)}</p>` : ""}
        ${dataSources && dataSources.length ? `<p><strong>Data sources available:</strong> ${esc(dataSources.join(", "))}</p>` : ""}
        ${isFreeMonth ? `<p><strong>Product emails:</strong> ${productEmails ? "Yes, opted in" : "No"}</p>` : ""}
        <p><strong>How they heard about us:</strong> ${esc(referrer || source || "Not provided")}</p>
        <p><strong>Asset requested:</strong> ${asset && ASSETS[asset] ? ASSETS[asset].title : "None"}</p>
        <p><strong>Time:</strong> ${new Date().toISOString()}</p>
        <p><strong>Submission ID:</strong> ${esc(sid)}</p>
        ${isSignalSeatTrial ? `<p>${savedToSheet ? "Saved to the Trial signups tab of the Muster Community Applications sheet." : `Not saved to the sheet (${sheet}); add it by hand.`}</p>` : ""}
      `,
      });
      console.log(`[lead:capture] sid=${sid} source=${source} email=${email} founder-notified`);
    } catch (notifyError) {
      // The durable capture step failed: fail the request loudly so the applicant
      // retries. Retries reuse the same submissionId and the CRM poller dedupes,
      // so this is safely retryable and independently observable via [lead:capture].
      console.error(`[lead:capture] sid=${sid} source=${source} email=${email} FAILED`, notifyError);
      if (!savedToSheet) {
        return NextResponse.json({ error: "Could not record your request. Please try again." }, { status: 500 });
      }
    }

    // 1b. Confirm the snapshot request to the lead (a confirmation failure must
    // not break lead capture — the founder notification above already landed).
    if (isSnapshot) {
      try {
        await transporter.sendMail({
          from: `"NexaWorks" <${smtpUser}>`,
          to: email,
          replyTo: "hello@nexaworks.tech",
          subject: "Your free AI Visibility Snapshot is being prepared",
          html: `
            <p>Hi ${name},</p>
            <p>We got your request — your free AI Visibility Snapshot for <strong>${company || "your company"}</strong> is being prepared.</p>
            <p>Here's what happens next:</p>
            <ol>
              <li>We run buyer-style prompts across ChatGPT, Perplexity, Gemini and Claude.</li>
              <li>We score your visibility and map who shows up instead of you.</li>
              <li>Your snapshot lands in this inbox within <strong>3 business days</strong> — with 3 concrete gaps.</li>
            </ol>
            <p>Nothing else to do. If you don't see it, reply to this email.</p>
            <p>— Sahil, Co-founder @ NexaWorks</p>
          `,
        });
      } catch (confirmError) {
        console.error("Snapshot confirmation email failed (lead notification already sent):", confirmError);
      }
    }

    // 1c. Confirm the Account Risk Snapshot request to the lead (a confirmation
    // failure must not break lead capture — the founder notification above already landed).
    if (isRiskSnapshot) {
      try {
        await transporter.sendMail({
          from: `"NexaWorks" <${smtpUser}>`,
          to: email,
          replyTo: "hello@nexaworks.tech",
          subject: "Your Account Risk Snapshot request is in",
          html: `
            <p>Hi ${name},</p>
            <p>We got your request — your free Account Risk Snapshot for <strong>${company || "your company"}</strong> is in the queue.</p>
            <p>Here's what happens next:</p>
            <ol>
              <li>We reply within <strong>one business day</strong> to arrange read-only access (or exports) for up to three of your data sources: CRM, call transcripts, tickets, Slack, or product usage.</li>
              <li>We rank your <strong>20 riskiest accounts</strong> and map the signals your health score missed.</li>
              <li>Your Snapshot lands within <strong>five business days</strong> — free, before you sign anything.</li>
            </ol>
            <p>Nothing else to do for now. If you don't hear from us, reply to this email.</p>
            <p>— Sahil, Co-founder @ NexaWorks</p>
          `,
        });
      } catch (confirmError) {
        // Independently observable and non-fatal: the lead is already captured
        // ([lead:capture] above). A confirmation failure never triggers a
        // re-submission of the lead.
        console.error(`[lead:confirm] sid=${sid} source=${source} email=${email} FAILED (lead already captured)`, confirmError);
      }
    }

    // 1d. Confirm the Muster AI trial request to the lead (a confirmation
    // failure must not break lead capture — the founder notification above
    // already landed).
    if (isFreeMonth) {
      try {
        await transporter.sendMail({
          from: `"NexaWorks" <${smtpUser}>`,
          to: email,
          replyTo: "hello@nexaworks.tech",
          subject: "Your free month of Muster is on its way",
          html: `
            <p>Hi ${esc(name)},</p>
            <p>Thanks for signing up. We are setting up a Muster workspace for <strong>${esc(company || "your company")}</strong>.</p>
            <p>Here's what happens next:</p>
            <ol>
              <li>We reply within <strong>one business day</strong> to book a short setup call.</li>
              <li>We help you connect your CRM, support desk, email, calls and product data with read-only access, or start from a spreadsheet.</li>
              <li>Your 30 days start when your workspace is ready. Up to 5 people from your team can use it.</li>
            </ol>
            <p>No card is needed, and nothing is charged automatically when the month ends. The full trial terms are at <a href="https://nexaworks.tech/trial-terms">nexaworks.tech/trial-terms</a>.</p>
            <p>Questions? Just reply to this email.</p>
            <p>Sahil, Co-founder, NexaWorks</p>
          `,
        });
      } catch (confirmError) {
        console.error(`[lead:confirm] sid=${sid} source=${source} email=${email} FAILED (lead already captured)`, confirmError);
      }
    } else if (isSignalSeatTrial) {
      try {
        await transporter.sendMail({
          from: `"NexaWorks" <${smtpUser}>`,
          to: email,
          replyTo: "hello@nexaworks.tech",
          subject: "Your Muster AI trial request is in",
          html: `
            <p>Hi ${name},</p>
            <p>We got your request. Your free month of Muster AI for <strong>${company || "your company"}</strong> are being set up.</p>
            <p>Here's what happens next:</p>
            <ol>
              <li>We reply within <strong>one business day</strong> to arrange read-only access to your CRM, support, calls and product data, or a simple CSV start.</li>
              <li>Your first daily risk brief can land within <strong>48 hours</strong> of access being in place.</li>
              <li>No card and no contract for the trial.</li>
            </ol>
            <p>Nothing else to do for now. If you don't hear from us, reply to this email.</p>
            <p>Sahil, Co-founder, NexaWorks</p>
          `,
        });
      } catch (confirmError) {
        console.error(`[lead:confirm] sid=${sid} source=${source} email=${email} FAILED (lead already captured)`, confirmError);
      }
    }

    // 2. Fulfill the lead magnet automatically (a fulfillment failure must not break lead capture)
    if (asset && ASSETS[asset]) {
      const a = ASSETS[asset];
      try {
        await transporter.sendMail({
          from: `"NexaWorks" <${smtpUser}>`,
          to: email,
          replyTo: "hello@nexaworks.tech",
          subject: `Your ${a.title}`,
          html: `
            <p>Hi${name && name !== "Sample brief request" ? ` ${name}` : ""},</p>
            <p>As promised — your <strong>${a.title}</strong> is attached.</p>
            <p>${a.intro}</p>
            <p>If you want to see what this looks like built from <i>your</i> data, try
            <a href="https://nexaworks.tech/pricing">Muster AI</a>, which sends a daily 8am risk brief with your
            top 5 at-risk accounts. One month free, no card.</p>
            <p>— Sahil, Co-founder @ NexaWorks</p>
          `,
          attachments: [
            {
              filename: a.filename,
              content: Buffer.from(a.content, "base64"),
              contentType: "application/pdf",
            },
          ],
        });
      } catch (fulfillError) {
        console.error("Fulfillment email failed (lead notification already sent):", fulfillError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending lead email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
